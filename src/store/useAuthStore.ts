import { create } from 'zustand'

// 1. Definimos los tipos de nuestro estado (Muy importante en TypeScript)
interface AuthState {
  email: string
  isAuthenticated: boolean
  login: (email: string) => void
  logout: () => void
}

// 2. Creamos el store (nuestra base de datos global)
export const useAuthStore = create<AuthState>((set) => ({
  email: '',
  isAuthenticated: false,
  login: (email: string) => set({ email, isAuthenticated: true }),
  logout: () => set({ email: '', isAuthenticated: false }),
}))
