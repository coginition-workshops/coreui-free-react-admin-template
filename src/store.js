import { legacy_createStore as createStore } from 'redux'

const initialState = {
  sidebarOpen: true,
  sidebarCollapsed: false,
  themeMode: 'light',
}

const changeState = (state = initialState, { type, ...rest }) => {
  switch (type) {
    case 'set':
      return { ...state, ...rest }
    case 'TOGGLE_SIDEBAR':
      return { ...state, sidebarOpen: !state.sidebarOpen }
    case 'TOGGLE_SIDEBAR_COLLAPSED':
      return { ...state, sidebarCollapsed: !state.sidebarCollapsed }
    case 'SET_THEME_MODE':
      return { ...state, themeMode: rest.themeMode }
    default:
      return state
  }
}

const store = createStore(changeState)
export default store
