import { Provider } from 'react-redux';
import './rtkUserPosts.css';
import { store } from './store';
import { useState } from 'react';
import UserList from './UserList';
import PostList from './PostList';

// Starter for Question 8. Wrap the screen in react-redux's Provider here (Part 1).
export default function RtkUserPosts() {
    const [selectedUser, setSelectedUser] = useState(null);
    return (
        <Provider store={store}>
            <div className="user-posts">
                <div className="user-list">
                    <UserList selectedUser={selectedUser} onSelectUser={setSelectedUser}></UserList>
                </div>
                <div className="post-list">
                    {selectedUser ? <PostList key={selectedUser.id} selectedUser={selectedUser}></PostList> : <p>Select a user to see their posts</p>}
                </div>
            </div>
        </Provider>
    );
}
