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
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable"
import { Card } from "./Card"
import { Card as CardType } from "../types/card"

interface DashboardProps {
  cards: CardType[]
  onDeleteCard: (id: number) => void
  onReorderCards: (cards: CardType[]) => void
}

export const Dashboard: React.FC<DashboardProps> = ({
  cards,
  onDeleteCard,
  onReorderCards,
}) => {
  const [activeId, setActiveId] = React.useState<number | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  const dashboardCards = cards.filter((card) => card.location === "dashboard")

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as number)
  }

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event

    if (over && active.id !== over.id) {
      const oldIndex = dashboardCards.findIndex((card) => card.id === active.id)
      const newIndex = dashboardCards.findIndex((card) => card.id === over.id)

      if (oldIndex !== -1 && newIndex !== -1) {
        const reordered = [...dashboardCards]
        const [movedCard] = reordered.splice(oldIndex, 1)
        reordered.splice(newIndex, 0, movedCard)

        const updatedCards = reordered.map((card, index) => ({
          ...card,
          position: index,
        }))

        const otherCards = cards.filter((card) => card.location !== "dashboard")
        onReorderCards([...otherCards, ...updatedCards])
      }
    }

    setActiveId(null)
  }

  const handleDragCancel = () => {
    setActiveId(null)
  }

  const activeCard = activeId
    ? dashboardCards.find((card) => card.id === activeId)
    : null

  return (
    <div className="w-full">
      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragStart={handleDragStart}
        onDragEnd={handleDragEnd}
        onDragCancel={handleDragCancel}
      >
        <SortableContext
          items={dashboardCards.map((card) => card.id)}
          strategy={rectSortingStrategy}
        >
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
            {dashboardCards.map((card) => (
              <Card key={card.id} card={card} onDelete={onDeleteCard} />
            ))}
          </div>
        </SortableContext>

        <DragOverlay>
          {activeCard ? <Card card={activeCard} onDelete={() => {}} /> : null}
        </DragOverlay>
      </DndContext>

      {dashboardCards.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Nenhum card no dashboard</p>
          <p className="text-sm mt-2">
            Clique no botão "+" para adicionar cards
          </p>
        </div>
      )}
    </div>
  )
}
