import { create } from 'zustand'

// 1. Definimos los tipos de nuestro estado (Muy importante en TypeScript)
interface CounterState {
  count: number
  increment: () => void
  decrement: () => void
  reset: () => void
}

// 2. Creamos el store (nuestra base de datos global)
export const useCounterStore = create<CounterState>((set) => ({
  count: 0,
  increment: () => set((state) => ({ count: state.count + 1 })),
  decrement: () => set((state) => ({ count: state.count - 1 })),
  reset: () => set({ count: 0 }),
}))
