// ===== API Response =====
export interface ApiResponse<T> {
  status: number
  message: string
  data: T
}

// ===== Auth =====
export interface LoginRequest {
  username: string
  password: string
}

export interface RegisterRequest {
  username: string
  email: string
  password: string
}

export interface RecoverPasswordRequest {
  email: string
  newPassword: string
}

export interface LoginResponse {
  token: string
  username: string
  role: string
  message: string
}

export interface AuthUser {
  token: string
  username: string
  role: string
}

// ===== Product =====
export interface Product {
  id: number
  name: string
  description: string
  price: number
  category: string
  imageUrl: string
  available: boolean
  createdAt: string
}

export type ProductCategory = 'HAMBURGUESAS' | 'PIZZAS' | 'BEBIDAS' | 'ACOMPANAMIENTOS'

// ===== Order =====
export interface OrderRequest {
  productId: number
  quantity: number
}

export interface OrderResponse {
  id: number
  userId: number
  productId: number
  productName: string
  quantity: number
  total: number
  status: OrderStatus
  createdAt: string
  updatedAt: string
}

export type OrderStatus = 'EN_PREPARACION' | 'EN_CAMINO' | 'ENTREGADO'

// ===== Cart =====
export interface CartItem {
  product: Product
  quantity: number
}

// ===== i18n =====
export type Language = 'es' | 'en' | 'pt'

export interface LocaleMessages {
  [key: string]: string
}
