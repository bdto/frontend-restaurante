import api from '../api/axios'
import type {
  ApiResponse,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  RecoverPasswordRequest,
} from '../types'

export const authService = {
  async login(data: LoginRequest, lang: string = 'es'): Promise<ApiResponse<LoginResponse>> {
    const response = await api.post<ApiResponse<LoginResponse>>(
      `/auth/login?lang=${lang}`,
      data
    )
    return response.data
  },

  async register(data: RegisterRequest, lang: string = 'es'): Promise<ApiResponse<LoginResponse>> {
    const response = await api.post<ApiResponse<LoginResponse>>(
      `/auth/register?lang=${lang}`,
      data
    )
    return response.data
  },

  async recoverPassword(data: RecoverPasswordRequest, lang: string = 'es'): Promise<ApiResponse<string>> {
    const response = await api.post<ApiResponse<string>>(
      `/auth/recover-password?lang=${lang}`,
      data
    )
    return response.data
  },
}
