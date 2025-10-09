import React from "react"
import { SortableContext, rectSortingStrategy } from "@dnd-kit/sortable"
import { useDroppable } from "@dnd-kit/core"
import { Card } from "./Card"
import { Card as CardType } from "../types/card"

interface DashboardProps {
  cards: CardType[]
  onDeleteCard: (id: number) => void
  onEditCard: (id: number, updates: Partial<CardType>) => void
}

export const Dashboard: React.FC<DashboardProps> = ({
  cards,
  onDeleteCard,
  onEditCard,
}) => {
  const { setNodeRef } = useDroppable({
    id: "dashboard",
  })

  const dashboardCards = cards
    .filter((card) => card.location === "dashboard")
    .sort((a, b) => a.position - b.position)

  return (
    <div ref={setNodeRef} className="w-full min-h-[400px]">
      <SortableContext
        items={dashboardCards.map((card) => card.id)}
        strategy={rectSortingStrategy}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 p-4">
          {dashboardCards.map((card) => (
            <Card
              key={card.id}
              card={card}
              onDelete={onDeleteCard}
              onEdit={onEditCard}
            />
          ))}
        </div>
      </SortableContext>

      {dashboardCards.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-lg">Nenhum card no dashboard</p>
          <p className="text-sm mt-2">
            Clique no botão "+" para adicionar cards ou arraste cards do
            carousel
          </p>
        </div>
      )}
    </div>
  )
}
