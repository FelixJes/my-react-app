import { useState } from 'react';

export default function AddTodo({ onAdd }) {
    const [title, setTitle] = useState('');

    function handleSubmit() {
        const trimmed = title.trim();
        if (!trimmed) return;
        onAdd(trimmed);
        setTitle('');
    }

    return (
        <form className="todo-add" onSubmit={(e) => {
            e.preventDefault();
            handleSubmit();
        }}>
            <input
                type="text"
                aria-label="New todo"
                placeholder="What needs doing?"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
}
