import './rtkUserPosts.css';

// Starter for Question 8. Wrap the screen in react-redux's Provider here (Part 1).
export default function RtkUserPosts() {
    return (
        <div className="user-posts">
            <div className="user-list">
                <p>Users go here</p>
            </div>
            <div className="post-list">
                <p>Select a user to see their posts</p>
            </div>
        </div>
    );
}
