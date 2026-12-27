import { useGetCommentsByPostQuery } from './postsApi';
import { getErrorMessage } from './getErrorMessage';

export default function CommentsList({ postId }) {
    const { data: comments, isLoading, isError, error } = useGetCommentsByPostQuery(postId);

    if (isError) return <p>Failed to load comments: {getErrorMessage(error)}</p>;
    if (isLoading) return <p>Loading comments...</p>;
    if (comments.length === 0) return <p>No comments found.</p>;

    return comments.map((comment) => (
        <div key={comment.id} className="post-comments">
            <p>{comment.name}</p>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
        </div>
    ));
}
