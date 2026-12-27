import { useState } from 'react';
import { useGetPostsByUserQuery } from './postsApi';
import { getErrorMessage } from './getErrorMessage';
import PostItem from './PostItem';

export default function PostList({ user }) {
    const [openPostId, setOpenPostId] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const { data: posts, isLoading, isFetching, isError, error } = useGetPostsByUserQuery(user);

    if (isError) return <p>Failed to load posts: {getErrorMessage(error)}</p>;
    if (isLoading) return <p>Loading posts...</p>;

    return (
        <>
            <h2 className="posts-heading">Posts by {user.name} ({posts.length})</h2>
            {posts.length === 0 && <p>This user has no posts yet.</p>}

            {posts.map((post) => (
                <PostItem
                    key={post.id}
                    post={post}
                    isOpen={openPostId === post.id}
                    onToggle={() => setOpenPostId(openPostId === post.id ? null : post.id)}
                    isEditing={isEditing}
                    onEditingChange={setIsEditing}
                />
            ))}

            {isFetching && <p>Updating posts...</p>}
        </>
    );
}
