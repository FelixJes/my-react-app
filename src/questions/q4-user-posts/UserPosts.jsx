import { useState } from 'react';
import useFetch from './useFetch.js'
import UserList from './UserList.jsx';

export default function UserPosts() {
    // const URL = `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
    // const { data, loading, error } = useFetch();
    const [selectedUserId, setSelectedUserId] = useState(null);

    const URL = 'https://jsonplaceholder.typicode.com/users'
    const { data: users, loading, error } = useFetch(URL);
    if (loading) return <p>Loading....</p>;
    if (error) return <p>Error: {error.message}</p>;
    return <UserList userData={users} selectedUserId={selectedUserId} onSelect={setSelectedUserId}></UserList>

}