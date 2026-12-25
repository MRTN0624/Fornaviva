import { describe, it, expect } from 'vitest'
import { initialState, serviceReducer as reduce } from '../src/serviceState.js'
import menu from '../../backend/data/menu.json'
const step = (s, type, extra = {}) => reduce(s, { type, ...extra })
describe('Disponibilidad independiente', () => {
  it('la copia local coincide con el backend', () => expect(initialState.dishes).toEqual(menu.carta))
  it('conserva la carta ante errores', () => expect(step(initialState, 'MENU_ERROR').dishes).toEqual(menu.carta))
  it('actualiza la carta cuando responde la API', () => expect(step(initialState, 'MENU_READY', { dishes: [] }).dishes).toEqual([]))
  it('permite reintentar la carta tras un error', () => {
    expect(step(step(initialState, 'MENU_ERROR'), 'RETRY_MENU').menu).toBe('loading')
  })
  it('no modifica la carta al recibir eventos desconocidos', () => {
    expect(step(initialState, 'UNKNOWN')).toBe(initialState)
  })
})
