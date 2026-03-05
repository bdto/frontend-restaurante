import api from '../api/axios'
import type { ApiResponse, Product } from '../types'

export const productService = {
  async getAll(): Promise<ApiResponse<Product[]>> {
    const response = await api.get<ApiResponse<Product[]>>('/products')
    return response.data
  },

  async getById(id: number, lang: string = 'es'): Promise<ApiResponse<Product>> {
    const response = await api.get<ApiResponse<Product>>(`/products/${id}?lang=${lang}`)
    return response.data
  },

  async getByCategory(category: string, lang: string = 'es'): Promise<ApiResponse<Product[]>> {
    const response = await api.get<ApiResponse<Product[]>>(
      `/products/category/${category}?lang=${lang}`
    )
    return response.data
  },

  async searchByName(name: string, lang: string = 'es'): Promise<ApiResponse<Product[]>> {
    const response = await api.get<ApiResponse<Product[]>>(
      `/products/search?name=${encodeURIComponent(name)}&lang=${lang}`
    )
    return response.data
  },
}
