import axios from "axios"
import { Card, CardFormData } from "../types/card"

const API_BASE_URL = "/api"

// Configurar timeout global para axios
axios.defaults.timeout = 3000 // 3 segundos

export const cardService = {
  async getAllCards(): Promise<Card[]> {
    const response = await axios.get<{ success: boolean; data: any[] }>(
      `${API_BASE_URL}/cards`
    )
    return response.data.data.map((card: any) => ({
      ...card,
      createdAt: card.created_at,
    }))
  },

  async createCard(cardData: CardFormData): Promise<Card> {
    const dataToSend = {
      ...cardData,
      location: "dashboard",
    }

    const response = await axios.post<{ success: boolean; data: any }>(
      `${API_BASE_URL}/cards`,
      dataToSend
    )

    return {
      ...response.data.data,
      createdAt: response.data.data.created_at,
    }
  },

  async updateCard(id: number, updates: Partial<Card>): Promise<Card> {
    const response = await axios.put<{ success: boolean; data: any }>(
      `${API_BASE_URL}/cards/${id}`,
      updates
    )

    return {
      ...response.data.data,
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

  async getCardsBySize(size: string): Promise<Card[]> {
    const response = await axios.get<{ success: boolean; data: any[] }>(
      `${API_BASE_URL}/cards/size/${size}`
    )
    return response.data.data.map((card: any) => ({
      ...card,
      createdAt: card.created_at,
    }))
  },
}
