import axios from "axios"
import { Card, CardFormData, CardSize } from "../types/card"

const API_BASE_URL = "/api"

// Mapeamento de tamanhos PT -> EN
const sizeMap: Record<CardSize, string> = {
  Pequeno: "small",
  Médio: "medium",
  Grande: "large",
}

// Mapeamento de tamanhos EN -> PT
const reverseSizeMap: Record<string, CardSize> = {
  small: "Pequeno",
  medium: "Médio",
  large: "Grande",
}

// Função auxiliar para converter tamanho PT -> EN
const mapSizeToEN = (size: CardSize): string => sizeMap[size]

// Função auxiliar para converter tamanho EN -> PT
const mapSizeToPT = (size: string): CardSize =>
  (reverseSizeMap[size] as CardSize) || "Médio"

export const cardService = {
  async getAllCards(): Promise<Card[]> {
    const response = await axios.get<{ success: boolean; data: any[] }>(
      `${API_BASE_URL}/cards`
    )
    // Converter tamanhos do backend (EN) para o frontend (PT)
    return response.data.data.map((card: any) => ({
      ...card,
      size: mapSizeToPT(card.size),
      createdAt: card.created_at,
    }))
  },

  async createCard(cardData: CardFormData): Promise<Card> {
    // Converter tamanho para inglês antes de enviar
    const dataToSend = {
      ...cardData,
      size: mapSizeToEN(cardData.size),
      location: "dashboard",
    }

    const response = await axios.post<{ success: boolean; data: any }>(
      `${API_BASE_URL}/cards`,
      dataToSend
    )

    // Converter resposta de volta para PT
    return {
      ...response.data.data,
      size: mapSizeToPT(response.data.data.size),
      createdAt: response.data.data.created_at,
    }
  },

  async updateCard(id: number, updates: Partial<Card>): Promise<Card> {
    // Converter tamanho se estiver presente
    const dataToSend: any = { ...updates }
    if (updates.size) {
      dataToSend.size = mapSizeToEN(updates.size)
    }

    const response = await axios.put<{ success: boolean; data: any }>(
      `${API_BASE_URL}/cards/${id}`,
      dataToSend
    )

    return {
      ...response.data.data,
      size: mapSizeToPT(response.data.data.size),
      createdAt: response.data.data.created_at,
    }
  },

  async deleteCard(id: number): Promise<void> {
    await axios.delete(`${API_BASE_URL}/cards/${id}`)
  },

  async reorderCards(
    cards: { id: number; position: number; location: string }[]
  ): Promise<void> {
    await axios.post(`${API_BASE_URL}/cards/reorder`, { cards })
  },
}
