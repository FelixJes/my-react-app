import { useState } from 'react';
import useFetch from './useFetch.js'
import UserList from './UserList.jsx';
import PostList from './PostList.jsx';
import './userPosts.css';

export default function UserPosts() {

    const [selectedUserId, setSelectedUserId] = useState(null);
    const URL = 'https://jsonplaceholder.typicode.com/users'
    const { data: users, loading, error } = useFetch(URL);

    if (error) return <p>Error: {error.message}</p>;
    if (loading || !users) return <div>Users Loading....</div>;
    const selectedUser = users.find((user) => user.id === selectedUserId);
    return (
        <div className="user-posts">
            <div className="user-list">
                <UserList
                    userData={users}
                    selectedUserId={selectedUserId}
                    onSelect={setSelectedUserId}>
                </UserList>
            </div>
            <div className="post-list">
                {selectedUser ? <PostList key={selectedUserId}
                    selectedUser={selectedUser}></PostList> : <p>Select a user to see their posts</p>}
            </div>
        </div>
    )
}