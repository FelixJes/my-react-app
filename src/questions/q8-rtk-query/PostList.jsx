import { useState } from 'react'
import { useGetPostsByUserQuery } from "./postsApi"
import { getErrorMessage } from './getErrorMessage';
import PostItem from './PostItem';

export default function PostList({ selectedUser }) {
    const [selectedPostId, setSelectedPostId] = useState(null);
    const { id: userId, name } = selectedUser;
    const { data: posts, isLoading, isError, error, isFetching } = useGetPostsByUserQuery(userId);

    if (isError) return <p>Failed to load posts: {getErrorMessage(error)}</p>
    if (isLoading) return <p>Loading Posts...</p>

    return <>
        <h2 className="posts-heading">Posts by {name} ({posts.length})</h2>

        {
            posts.map((post) => (
                <PostItem
                    key={post.id}
                    post={post}
                    userId={userId}
                    isOpen={selectedPostId === post.id}
                    onToggle={() => setSelectedPostId(selectedPostId === post.id ? null : post.id)}
                />
            ))
        }
        {isFetching && <p>Fetching data in Background...</p>}
    </>
}
