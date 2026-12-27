import { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './store';
import { useGetUsersQuery } from './postsApi';
import UserList from './UserList';
import PostList from './PostList';
import './supportPosts.css';

export default function SupportPosts() {
    const [selectedUser, setSelectedUser] = useState(null);
    const { data: users = [] } = useGetUsersQuery();

    return (
        <Provider store={store}>
            <h1 className="support-title">Support: user posts ({users.length} users)</h1>
            <div className="user-posts">
                <div className="user-list">
                    <UserList selectedUser={selectedUser} onSelectUser={setSelectedUser} />
                </div>
                <div className="post-list">
                    {selectedUser
                        ? <PostList user={selectedUser} />
                        : <p>Select a user to see their posts</p>}
                </div>
            </div>
        </Provider>
    );
}
