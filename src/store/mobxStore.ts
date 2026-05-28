import { makeAutoObservable } from 'mobx'

class CounterStore {
  // Nuestro estado
  count = 0

  constructor() {
    // Esta función mágica hace que React sepa cuándo cambió el estado
    makeAutoObservable(this)
  }

  // Acciones
  increment = () => {
    this.count += 1
  }

  decrement = () => {
    this.count -= 1
  }

  reset = () => {
    this.count = 0
  }
}

// Exportamos una instancia lista para usar
export const mobxStore = new CounterStore()
