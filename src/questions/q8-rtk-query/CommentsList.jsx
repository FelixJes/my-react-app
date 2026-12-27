import { useGetCommentsByPostQuery } from "./postsApi";
import { getErrorMessage } from './getErrorMessage';

export default function CommentsList({ selectedPostId }) {
    const { data: comments, isLoading, isFetching, error, isError } = useGetCommentsByPostQuery(selectedPostId);

    if (isError) return <p>Failed to load comments: {getErrorMessage(error)}</p>
    if (isLoading) return <p>Loading Comments...</p>

    return <>
        {
            comments.length === 0 ? <p>No Comments Found</p> : comments.map((comment) =>
            (<div key={comment.id} className="post-comments">
                <p>Name: {comment.name}</p>
                <p>Email: {comment.email}</p>
                <p>Comment: {comment.body}</p>
            </div>))
        }
        {isFetching && !isLoading && <p>Fetching data in Background...</p>}
    </>
}