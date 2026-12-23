import { useState } from 'react';

export default function TodoItem({ todo, onToggle, onDelete, onAddNote }) {
    const [note, setNote] = useState('');

    return (
        <li className={todo.completed ? 'todo-item todo-item-done' : 'todo-item'}>
            <label>
                <input type="checkbox" checked={todo.completed} onChange={onToggle} />
                <span>{todo.title}</span>
            </label>
            <input
                type="text"
                aria-label={`Note for ${todo.title}`}
                placeholder="Note"
                value={note}
                onChange={(event) => {
                    setNote(event.target.value);
                    onAddNote(note);
                }}
            />
            <button type="button" onClick={onDelete}>Delete</button>
        </li>
    );
}
