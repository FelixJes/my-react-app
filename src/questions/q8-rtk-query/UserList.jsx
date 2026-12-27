import { useGetUsersQuery } from "./postsApi";
import { getErrorMessage } from './getErrorMessage';

export default function UserList({ selectedUser, onSelectUser }) {

    const { data: users, isLoading, isFetching, isError, error } = useGetUsersQuery();

    function handleEvent(id) {
        const selectedUserDetails = users.find((user) => user.id === id);
        onSelectUser(selectedUserDetails ?? null);
    }

    if (isError) return <p>Failed to load users: {getErrorMessage(error)}</p>
    if (isLoading) return <p>Loading Users...</p>
    return <>
        {users.length === 0 ? <p>No users Found</p> :
            users.map((user) => (<div key={user.id}
                className={selectedUser && user.id === selectedUser.id ? "user selectedUser" : "user"}
                onClick={() => handleEvent(user.id)}>
                <p>Name: {user.name}</p>
                <p>Email: {user.email}</p>
                <p>Website: {user.website}</p>
            </div>))
        }
        {isFetching && !isLoading && <p>Fetching data in Background...</p>}
    </>
}