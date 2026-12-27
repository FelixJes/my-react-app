import './postsManager.css';

// Starter for Question 10. Wrap the screen in react-redux's Provider here (Part 1),
// and move the screen itself into a child component that can use the hooks.
export default function PostsManager() {
    return (
        <div className="posts-manager">
            <div className="toolbar">
                <label>
                    Show posts by{' '}
                    <select disabled>
                        <option>Users go here</option>
                    </select>
                </label>
                <button type="button" className="primary" disabled>New post</button>
            </div>

            {/* The form goes here when Create or Edit is open */}

            <div className="post-cards">
                <p>Posts go here</p>
            </div>
        </div>
    );
}
