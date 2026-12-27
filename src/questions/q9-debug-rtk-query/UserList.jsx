import { useGetUsersQuery } from './postsApi';
import { getErrorMessage } from './getErrorMessage';

export default function UserList({ selectedUser, onSelectUser }) {
    const { data: users, isLoading, isError, error } = useGetUsersQuery();

    if (isError) return <p>Failed to load users: {getErrorMessage(error)}</p>;
    if (isLoading) return <p>Loading users...</p>;

    return users.map((user) => (
        <div
            key={user.id}
            className={selectedUser?.id === user.id ? 'user selectedUser' : 'user'}
            onClick={() => onSelectUser(user)}
        >
            <p>{user.name}</p>
            <p>{user.email}</p>
            <p>{user.website}</p>
        </div>
    ));
}
