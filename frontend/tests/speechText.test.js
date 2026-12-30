import { expect, it } from 'vitest'
import { normalizeSpeech, menuSpeech } from '../src/speechText'
it('normalizes split shifts and overnight hours', () => {
  expect(normalizeSpeech('13:00–16:00 · 20:00–23:30')).toBe('de una de la tarde a cuatro de la tarde ; de ocho de la noche a once y media de la noche')
  expect(normalizeSpeech('20:00–01:00')).toContain('una de la madrugada')
})
it('normalizes prices and units', () => {
  expect(normalizeSpeech('13,50 € · 250 g · 15 %')).toBe('13 euros con 50 céntimos ; 250 gramos ; 15 por ciento')
})
it('includes every supplied dish and preserves allergen uncertainty', () => {
  const dishes = [{id:'a', nombre:'Pizza', categoria:'Pizzas', descripcion:'Tomate', precio:13.5},{id:'b',nombre:'Tiramisú',categoria:'Dolci',descripcion:'Café',precio:5}]
  const result = menuSpeech(dishes,{platos:[{id:'a',alergenos:['gluten']}]})
  expect(result).toContain('gluten')
  expect(result).toContain('Tiramisú')
  expect(result).toContain('Información de alérgenos no confirmada')
})
