export const MAX_TEAM_SIZE = 3

export const initialTeamState = { selectedId: null, teamIds: [] }

export function teamReducer(state, action) {
  switch (action.type) {
    case 'selected':
      return {
        ...state,
        selectedId: state.selectedId === action.payload ? null : action.payload
      }
    case 'closed':
      return {
        ...state,
        selectedId: null
      }
    case 'added':
      if (state.teamIds.length >= MAX_TEAM_SIZE) return state
      if (state.teamIds.includes(action.payload)) return state
      return {
        ...state,
        teamIds: [...state.teamIds, action.payload]
      }
    case 'removed':
      return {
        ...state,
        teamIds: state.teamIds.filter((id) => id !== action.payload)
      }
    default:
      return state;
  }
}
