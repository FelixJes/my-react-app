import { useState } from 'react';
import useFetch from './useFetch';
import TodoPanel from './TodoPanel';
import ViewTimer from './ViewTimer';
import './todos.css';

const USERS_URL = 'https://jsonplaceholder.typicode.com/users';

export default function TodoBoard() {
    const [selectedUserId, setSelectedUserId] = useState(null);
    const { data: users, loading, error } = useFetch(USERS_URL);

    if (error) return <p>Error: {error.message}</p>;
    if (loading || !users) return <p>Loading users...</p>;

    const selectedUser = users.find((user) => user.id === selectedUserId);

    return (
        <div className="todo-board">
            <div className="todo-users">
                {users.map((user) => (
                    <button
                        key={user.id}
                        type="button"
                        className={user.id === selectedUserId ? 'todo-user todo-user-selected' : 'todo-user'}
                        onClick={() => setSelectedUserId(user.id)}
                    >
                        {user.name}
                    </button>
                ))}
            </div>
            <div className="todo-main">
                {selectedUser ? (
                    <>
                        <h2>Todos for {selectedUser.name}</h2>
                        <ViewTimer userId={selectedUser.id} />
                        <TodoPanel userId={selectedUser.id} />
                    </>
                ) : (
                    <p>Select a user to see their todos</p>
                )}
            </div>
        </div>
    );
}
