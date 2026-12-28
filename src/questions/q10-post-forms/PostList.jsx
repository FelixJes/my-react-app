import { useGetPostsQuery } from './postApi';
import { getErrorMessage } from './getErrorMessage';

export default function PostList({ userId, onEdit }) {
    const { data: posts, isLoading, isError, error } = useGetPostsQuery(userId);

    if (isError) return <p>Failed to load posts: {getErrorMessage(error)}</p>;
    if (isLoading || !posts) return <p>Loading posts...</p>;
    if (posts.length === 0) return <p>This user has no posts yet.</p>;

    return (
        <div className="post-cards">
            {posts.map((post) => (
                <div key={post.id} className="post-card">
                    <div className="post-card-header">
                        <h3>{post.title}</h3>
                        <button type="button" onClick={() => onEdit(post)}>Edit</button>
                    </div>
                    <p>{post.body}</p>
                    {post.isLocal && (
                        <p className="post-note">
                            New post. The test server doesn't store it, so your changes stay in this browser tab only.
                        </p>
                    )}
                </div>
            ))}
        </div>
    );
}
