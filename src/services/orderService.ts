import api from '../api/axios'
import type { ApiResponse, OrderRequest, OrderResponse } from '../types'

export const orderService = {
  async create(data: OrderRequest, lang: string = 'es'): Promise<ApiResponse<OrderResponse>> {
    const response = await api.post<ApiResponse<OrderResponse>>(
      `/orders?lang=${lang}`,
      data
    )
    return response.data
  },

  async getById(id: number, lang: string = 'es'): Promise<ApiResponse<OrderResponse>> {
    const response = await api.get<ApiResponse<OrderResponse>>(
      `/orders/${id}?lang=${lang}`
    )
    return response.data
  },

  async getMyOrders(lang: string = 'es'): Promise<ApiResponse<OrderResponse[]>> {
    const response = await api.get<ApiResponse<OrderResponse[]>>(
      `/orders/my-orders?lang=${lang}`
    )
    return response.data
  },

  async updateStatus(
    id: number,
    status: string,
    lang: string = 'es'
  ): Promise<ApiResponse<OrderResponse>> {
    const response = await api.put<ApiResponse<OrderResponse>>(
      `/orders/${id}/status?status=${status}&lang=${lang}`
    )
    return response.data
  },

  createTrackingSource(id: number): EventSource {
    return new EventSource(`/api/orders/track/${id}`)
  },
}
