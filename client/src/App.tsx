import React from "react"
import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  closestCenter,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core"
import { Dashboard } from "./components/Dashboard"
import { Carousel } from "./components/Carousel"
import { AddCardButton } from "./components/AddCardButton"
import { Card as CardType, CardFormData } from "./types/card"
import { cardService } from "./services/cardService"
import { Card } from "./components/Card"

function App() {
  const [cards, setCards] = React.useState<CardType[]>([])
  const [activeId, setActiveId] = React.useState<number | null>(null)
  const [loading, setLoading] = React.useState(true)
  const [error, setError] = React.useState<string | null>(null)
  const [selectedSize, setSelectedSize] = React.useState<string>("all")

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  // Carregar cards do servidor
  React.useEffect(() => {
    loadCards()
  }, [selectedSize])

  const loadCards = async () => {
    try {
      setLoading(true)
      let data: CardType[]

      if (selectedSize === "all") {
        data = await cardService.getAllCards()
      } else {
        data = await cardService.getCardsBySize(selectedSize)
      }

      const sortedData = data.sort((a, b) => {
        if (a.location !== b.location) {
          return a.location === "dashboard" ? -1 : 1
        }
        return a.position - b.position
      })
      setCards(sortedData)
      setError(null)
    } catch (err) {
      console.error("Erro ao carregar cards:", err)
      setError("Não foi possível conectar ao servidor. Trabalhando offline.")
      // Se falhar, inicializa com array vazio
      setCards([])
    } finally {
      setLoading(false)
    }
  }

  const handleAddCard = async (cardData: CardFormData) => {
    try {
      const newCard = await cardService.createCard(cardData)
      setCards((prev) => [...prev, newCard])
    } catch (err) {
      console.error("Erro ao criar card:", err)
      const tempCard: CardType = {
        id: Date.now(),
        ...cardData,
        position: cards.length,
        location: "dashboard",
        createdAt: new Date().toISOString(),
      }
      setCards((prev) => [...prev, tempCard])
    }
  }

  const handleDeleteCard = async (id: number) => {
    try {
      await cardService.deleteCard(id)
      setCards((prev) => prev.filter((card) => card.id !== id))
    } catch (err) {
      console.error("Erro ao deletar card:", err)
      setCards((prev) => prev.filter((card) => card.id !== id))
    }
  }

  const handleEditCard = async (id: number, updates: Partial<CardType>) => {
    try {
      // Atualizar localmente primeiro
      setCards((prev) =>
        prev.map((card) => (card.id === id ? { ...card, ...updates } : card))
      )

      // Sincronizar com o servidor
      await cardService.updateCard(id, updates)
    } catch (err) {
      console.error("Erro ao editar card:", err)
    }
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number)
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    setActiveId(null)

    if (!over) {
      return
    }

    const activeCard = cards.find((card) => card.id === active.id)
    if (!activeCard) return

    const overCard = cards.find((card) => card.id === over.id)
    let targetLocation: "dashboard" | "carousel" = activeCard.location

    if (over.id === "dashboard" || over.id === "carousel") {
      targetLocation = over.id as "dashboard" | "carousel"
    } else if (overCard) {
      targetLocation = overCard.location
    }

    if (activeCard.location !== targetLocation) {
      const updatedCard = { ...activeCard, location: targetLocation }

      setCards((prev) =>
        prev.map((card) => (card.id === activeCard.id ? updatedCard : card))
      )

      try {
        await cardService.updateCard(activeCard.id, {
          location: targetLocation,
        })
      } catch (err) {
        console.error("Erro ao mover card:", err)
      }
    } else if (
      overCard &&
      active.id !== over.id &&
      activeCard.location === overCard.location
    ) {
      const cardsInLocation = cards.filter(
        (card) => card.location === activeCard.location
      )

      const oldIndex = cardsInLocation.findIndex(
        (card) => card.id === active.id
      )
      const newIndex = cardsInLocation.findIndex((card) => card.id === over.id)

      if (oldIndex !== -1 && newIndex !== -1) {
        const reordered = [...cardsInLocation]
        const [movedCard] = reordered.splice(oldIndex, 1)
        reordered.splice(newIndex, 0, movedCard)

        const updatedCards = reordered.map((card, index) => ({
          ...card,
          position: index,
        }))

        const otherCards = cards.filter(
          (card) => card.location !== activeCard.location
        )
        setCards([...otherCards, ...updatedCards])

        // Sincronizar com servidor
        try {
          const cardsToUpdate = updatedCards.map((card) => ({
            id: card.id,
            position: card.position,
            location: card.location,
          }))
          await cardService.reorderCards(cardsToUpdate)
        } catch (err) {
          console.error("Erro ao reordenar cards:", err)
        }
      }
    }
  }

  const handleDragCancel = () => {
    setActiveId(null)
  }

  const activeCard = activeId
    ? cards.find((card) => card.id === activeId)
    : null

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl text-gray-600">Carregando...</div>
      </div>
    )
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCenter}
      onDragStart={handleDragStart}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="min-h-screen flex flex-col bg-gray-50">
        <header className="bg-white shadow-sm border-b border-gray-200 py-4 px-6">
          <div className="flex items-center justify-between max-w-7xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

            <div className="flex items-center gap-2">
              <label
                htmlFor="sizeFilter"
                className="text-sm font-medium text-gray-700"
              >
                Filtrar:
              </label>
              <select
                id="sizeFilter"
                value={selectedSize}
                onChange={(e) => setSelectedSize(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white appearance-none"
              >
                <option value="all">Todos</option>
                <option value="Pequeno">Pequeno</option>
                <option value="Médio">Médio</option>
                <option value="Grande">Grande</option>
              </select>
            </div>
          </div>
          {error && (
            <p className="text-sm text-yellow-600 mt-2 text-center">
              ⚠️ {error}
            </p>
          )}
        </header>

        <main className="flex-1 overflow-y-auto pb-4">
          <Dashboard
            cards={cards}
            onDeleteCard={handleDeleteCard}
            onEditCard={handleEditCard}
          />
        </main>

        <div className="sticky bottom-0">
          <Carousel
            cards={cards}
            onDeleteCard={handleDeleteCard}
            onEditCard={handleEditCard}
          />
        </div>

        <AddCardButton onAddCard={handleAddCard} />

        <DragOverlay>
          {activeCard ? <Card card={activeCard} onDelete={() => {}} /> : null}
        </DragOverlay>
      </div>
    </DndContext>
  )
}

export default App
