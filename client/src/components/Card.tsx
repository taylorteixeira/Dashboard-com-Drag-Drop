import React from "react"
import { useSortable } from "@dnd-kit/sortable"
import { CSS } from "@dnd-kit/utilities"
import { Card as CardType } from "../types/card"
import { RemoveModal } from "./RemoveModal"
import { EditModal } from "./EditModal"

interface CardProps {
  card: CardType
  onDelete: (id: number) => void
  onEdit?: (id: number, updates: Partial<CardType>) => void
}

const sizeClasses = {
  Pequeno: "card-small",
  Médio: "card-medium",
  Grande: "card-large",
}

export const Card: React.FC<CardProps> = ({ card, onDelete, onEdit }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = React.useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = React.useState(false)

  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: card.id })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`
        ${sizeClasses[card.size]}
        bg-white rounded-lg shadow-md hover:shadow-lg
        p-4 cursor-grab active:cursor-grabbing
        border border-gray-200 transition-all
        flex flex-col justify-between
      `}
    >
      <div className="flex-1 overflow-hidden">
        <h3 className="text-lg font-semibold text-gray-800 mb-2 truncate">
          {card.title}
        </h3>
        <p className="text-sm text-gray-600 line-clamp-3">{card.content}</p>
      </div>

      <div className="flex justify-between items-center mt-3 pt-3 border-t border-gray-100">
        <span className="text-xs text-gray-500 font-medium px-2 py-1 bg-gray-100 rounded">
          {card.size}
        </span>
        <div className="flex gap-1">
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsEditModalOpen(true)
            }}
            className="text-blue-500 hover:text-blue-700 hover:bg-blue-50 p-1.5 rounded transition-colors"
            title="Editar card"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
            </svg>
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation()
              setIsDeleteModalOpen(true)
            }}
            className="text-red-500 hover:text-red-700 hover:bg-red-50 p-1.5 rounded transition-colors"
            title="Remover card"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-5 w-5"
              viewBox="0 0 20 20"
              fill="currentColor"
            >
              <path
                fillRule="evenodd"
                d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
      </div>

      <EditModal
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={(data) => {
          if (onEdit) {
            onEdit(card.id, data)
          }
        }}
        initialData={{
          title: card.title,
          content: card.content,
          size: card.size,
        }}
      />

      <RemoveModal
        isOpen={isDeleteModalOpen}
        onClose={() => setIsDeleteModalOpen(false)}
        onConfirm={() => onDelete(card.id)}
        title="Confirmar Exclusão"
        message={`Tem certeza que deseja excluir o card "${card.title}"?`}
      />
    </div>
  )
}
