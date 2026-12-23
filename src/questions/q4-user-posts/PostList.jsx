import { useState } from "react";

import useFetch from "./useFetch";
import PostItem from "./PostItem";


export default function PostList({ selectedUser }) {
    const [selectedPost, setSelectedPost] = useState(null);

    const { id, name } = selectedUser;
    const URL = `https://jsonplaceholder.typicode.com/posts?userId=${id}`
    const { data: postData, loading, error } = useFetch(URL);
    if (error) return <p>Error: {error.message}</p>;
    if (loading || !postData) return <p>Posts Loading....</p>;

    return <>
        <h2>Posts by {name} ({postData.length})</h2>
        {postData.length === 0 ? <p>No Post Found</p> :
            postData.map((post) => <div className="post" key={post.id} >
                <p className="post-title" onClick={() => setSelectedPost(selectedPost?.id === post.id ? null : post)}>{post.title}</p>
                {selectedPost && selectedPost.id === post.id && <div className="post-item" >
                    <PostItem key={post.id} post={post}></PostItem>
                </div>}
            </div>)
        }
    </>;
}