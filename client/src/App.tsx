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
  DragOverEvent,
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
  }, [])

  const loadCards = async () => {
    try {
      setLoading(true)
      const data = await cardService.getAllCards()
      setCards(data)
      setError(null)
    } catch (err) {
      console.error("Erro ao carregar cards:", err)
      setError("Falha ao carregar cards. Usando dados locais.")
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

  const handleReorderCards = async (newCards: CardType[]) => {
    setCards(newCards)

    try {
      const cardsToUpdate = newCards.map((card) => ({
        id: card.id,
        position: card.position,
        location: card.location,
      }))
      await cardService.reorderCards(cardsToUpdate)
    } catch (err) {
      console.error("Erro ao reordenar cards:", err)
    }
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event

    if (!over) return

    const activeCard = cards.find((card) => card.id === active.id)
    const overContainer = over.data.current?.sortable?.containerId || over.id

    if (activeCard && typeof overContainer === "string") {
      const newLocation = overContainer as "dashboard" | "carousel"

      if (activeCard.location !== newLocation) {
        setCards((prev) =>
          prev.map((card) =>
            card.id === activeCard.id
              ? { ...card, location: newLocation }
              : card
          )
        )
      }
    }
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event

    if (!over) {
      setActiveId(null)
      return
    }

    const activeCard = cards.find((card) => card.id === active.id)

    if (activeCard) {
      let targetLocation: "dashboard" | "carousel" = activeCard.location

      if (over.id === "dashboard" || over.id === "carousel") {
        targetLocation = over.id as "dashboard" | "carousel"
      } else {
        const overCard = cards.find((card) => card.id === over.id)
        if (overCard) {
          targetLocation = overCard.location
        }
      }

      // Atualizar location do crd
      const updatedCard = { ...activeCard, location: targetLocation }

      try {
        await cardService.updateCard(activeCard.id, {
          location: targetLocation,
        })
        setCards((prev) =>
          prev.map((card) => (card.id === activeCard.id ? updatedCard : card))
        )
      } catch (err) {
        console.error("Erro ao mover card:", err)
        setCards((prev) =>
          prev.map((card) => (card.id === activeCard.id ? updatedCard : card))
        )
      }
    }

    setActiveId(null)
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
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
      onDragCancel={handleDragCancel}
    >
      <div className="min-h-screen flex flex-col bg-gray-50">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 py-4 px-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Dashboard com Drag & Drop
          </h1>
          {error && <p className="text-sm text-yellow-600 mt-2">⚠️ {error}</p>}
        </header>

        <main className="flex-1 overflow-y-auto pb-4">
          <Dashboard
            cards={cards}
            onDeleteCard={handleDeleteCard}
            onReorderCards={handleReorderCards}
          />
        </main>

        <div className="sticky bottom-0">
          <Carousel
            cards={cards}
            onDeleteCard={handleDeleteCard}
            onReorderCards={handleReorderCards}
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
