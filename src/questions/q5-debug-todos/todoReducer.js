
export const ADD = 'ADD';
export const TOGGLE = 'TOGGLE';
export const DELETE = 'DELETE';
export const NOTE = 'NOTE';

export function todoReducer(todos, action) {
    switch (action.type) {
        case ADD:
            return [
                { id: crypto.randomUUID(), title: action.payload, completed: false },
                ...todos,
            ];
        case TOGGLE: {
            return todos.map((todo) => todo.id === action.payload ? { ...todo, completed: !todo.completed } : todo);
        }
        case DELETE:
            return todos.filter((item) => item.id !== action.payload);
        case NOTE:
            return todos.map((todo) => todo.id === action.payload.id ? { ...todo, note: action.payload.note } : todo);
        default:
            return todos;
    }
}
