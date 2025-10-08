export type CardSize = "Pequeno" | "Médio" | "Grande"

export interface Card {
  id: number
  title: string
  content: string
  size: CardSize
  position: number
  location: "dashboard" | "carousel"
  createdAt: string
}

export interface CardFormData {
  title: string
  content: string
  size: CardSize
}

export interface DragItem {
  id: number
  location: "dashboard" | "carousel"
}
