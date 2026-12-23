import { useMemo, useReducer, useState } from 'react';
import { ADD, TOGGLE, DELETE, todoReducer, NOTE } from './todoReducer';
import AddTodo from './AddTodo';
import TodoItem from './TodoItem';

export default function TodoList({ initialTodos }) {
    const [todos, dispatch] = useReducer(todoReducer, initialTodos);
    const [search, setSearch] = useState('');
    const [sortByTitle, setSortByTitle] = useState(false);

    const doneCount = useMemo(
        () => todos.filter((todo) => todo.completed).length,
        [todos]
    );

    const sortedTodos = sortByTitle
        ? [...todos].sort((a, b) => a.title.localeCompare(b.title))
        : todos;

    const visibleTodos = sortedTodos.filter((todo) =>
        todo.title.toLowerCase().includes(search.trim().toLowerCase())
    );

    return (
        <>
            <p className="todo-progress">{doneCount} of {todos.length} done</p>

            <AddTodo onAdd={(title) => dispatch({ type: ADD, payload: title })} />

            <div className="todo-controls">
                <input
                    type="text"
                    aria-label="Search todos"
                    placeholder="Search todos"
                    value={search}
                    onChange={(event) => setSearch(event.target.value)}
                />
                <label>
                    <input
                        type="checkbox"
                        checked={sortByTitle}
                        onChange={(event) => setSortByTitle(event.target.checked)}
                    />
                    Sort A–Z
                </label>
            </div>

            {visibleTodos.length > 0 && (
                <ul className="todo-list">
                    {visibleTodos.map((todo) => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={() => dispatch({ type: TOGGLE, payload: todo.id })}
                            onDelete={() => dispatch({ type: DELETE, payload: todo.id })}
                            onAddNote={(note) => dispatch({ type: NOTE, payload: { id: todo.id, note: note } })}
                        />
                    ))}
                </ul>
            )}
            {(visibleTodos.length === 0) && <p>No todos found</p>}
        </>
    );
}
