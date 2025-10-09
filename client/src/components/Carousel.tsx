import React from "react"
import {
  SortableContext,
  horizontalListSortingStrategy,
} from "@dnd-kit/sortable"
import { useDroppable } from "@dnd-kit/core"
import { Card } from "./Card"
import { Card as CardType } from "../types/card"

interface CarouselProps {
  cards: CardType[]
  onDeleteCard: (id: number) => void
  onEditCard: (id: number, updates: Partial<CardType>) => void
}

export const Carousel: React.FC<CarouselProps> = ({
  cards,
  onDeleteCard,
  onEditCard,
}) => {
  const { setNodeRef } = useDroppable({
    id: "carousel",
  })

  const carouselCards = cards
    .filter((card) => card.location === "carousel")
    .sort((a, b) => a.position - b.position)

  return (
    <div
      ref={setNodeRef}
      className="w-full bg-white border-t-2 border-gray-200 shadow-lg"
    >
      <div className="px-4 py-3">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Carousel</h2>

        <SortableContext
          items={carouselCards.map((card) => card.id)}
          strategy={horizontalListSortingStrategy}
        >
          <div className="flex gap-4 overflow-x-auto pb-2 min-h-[200px]">
            {carouselCards.map((card) => (
              <div key={card.id} className="flex-shrink-0 w-64">
                <Card card={card} onDelete={onDeleteCard} onEdit={onEditCard} />
              </div>
            ))}
          </div>
        </SortableContext>

        {carouselCards.length === 0 && (
          <div className="text-center py-8 text-gray-400">
            <p className="text-sm">Arraste cards aqui para o carousel</p>
          </div>
        )}
      </div>
    </div>
  )
}
