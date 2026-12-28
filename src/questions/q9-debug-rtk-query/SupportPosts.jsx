import { useState } from 'react';
import { useGetUsersQuery } from './postsApi';
import UserList from './UserList';
import PostList from './PostList';
import './supportPosts.css';



export default function SupportPosts() {
    const [selectedUser, setSelectedUser] = useState(null);
    const { data: users = [] } = useGetUsersQuery();

    return (
        <>
            <h1 className="support-title">Support: user posts ({users.length} users)</h1>
            <div className="user-posts">
                <div className="user-list">
                    <UserList selectedUser={selectedUser} onSelectUser={setSelectedUser} />
                </div>
                <div className="post-list">
                    {selectedUser
                        ? <PostList key={selectedUser.id} user={selectedUser} />
                        : <p>Select a user to see their posts</p>}
                </div>
            </div>
        </>
    );
}
