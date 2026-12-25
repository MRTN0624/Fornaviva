import menu from './data/menu.json'
export const CONNECTION_TIMEOUT_MS = 90000
export const initialState = { menu: 'loading', dishes: menu.carta }
export function serviceReducer(state, event) {
  switch (event.type) {
    case 'MENU_READY': return { ...state, menu: 'ready', dishes: event.dishes }
    case 'MENU_ERROR': return { ...state, menu: 'error' }
    case 'RETRY_MENU': return state.menu === 'error' ? { ...state, menu: 'loading' } : state
    default: return state
  }
}
