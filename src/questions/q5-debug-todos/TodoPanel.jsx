import useFetch from './useFetch';
import TodoList from './TodoList';

export default function TodoPanel({ userId }) {
    const url = `https://jsonplaceholder.typicode.com/todos?userId=${userId}`;
    const { data: todos, loading, error } = useFetch(url);

    if (error) return <p>Error: {error.message}</p>;
    if (loading || !todos) return <p>Loading todos...</p>;

    return <TodoList initialTodos={todos} />;
}
