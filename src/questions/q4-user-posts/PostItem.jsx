import useFetch from "./useFetch";



export default function PostItem({ post }) {
    const { id } = post;
    const URL = `https://jsonplaceholder.typicode.com/comments?postId=${id}`;
    const { data: postComments, loading, error } = useFetch(URL);

    if (error) return <p>{error.message}</p>
    if (loading || !postComments) return <p>Posts Comments are loading...</p>
    return <>
        {postComments.length === 0 ? <div>No Comments</div> : postComments.map((comment) => <div className="post-comments" key={comment.id}>
            <p>{comment.name}</p>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
        </div>)}
    </>;
}