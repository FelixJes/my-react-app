import { useState } from 'react';
import { useUpdatePostTitleMutation } from './postsApi';
import { getErrorMessage } from './getErrorMessage';
import CommentsList from './CommentsList';

export default function PostItem({ post, isOpen, onToggle }) {
    const [draftTitle, setDraftTitle] = useState(post.title);
    const [saveError, setSaveError] = useState(null);
    const [isEditing, setIsEditing] = useState(false);
    const [updatePostTitle] = useUpdatePostTitleMutation();

    const trimmed = draftTitle.trim();

    function startEditing() {
        setDraftTitle(post.title);
        setSaveError(null);
        setIsEditing(true);
    }

    async function handleSave(event) {
        event.preventDefault();
        if (!trimmed) return;

        setIsEditing(false);
        setSaveError(null);
        try {
            await updatePostTitle({ id: post.id, title: trimmed, userId: post.userId }).unwrap();
        } catch (error) {
            setSaveError(`Couldn't save the title: ${getErrorMessage(error)}`);
        }
    }

    return (
        <div className="post">
            {isEditing ? (
                <form className="post-edit" onSubmit={handleSave}>
                    <input
                        value={draftTitle}
                        onChange={(event) => setDraftTitle(event.target.value)}
                        aria-label="Post title"
                    />
                    <button type="submit" disabled={!trimmed}>Save</button>
                    <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
                </form>
            ) : (
                <div className="post-header">
                    <p className={isOpen ? 'post-title open' : 'post-title'} onClick={onToggle}>
                        {post.title}
                    </p>
                    <button type="button" onClick={startEditing}>Edit</button>
                </div>
            )}

            {saveError && <p className="post-error">{saveError}</p>}

            <p className="post-body">{post.body}</p>

            {isOpen && (
                <div className="post-item">
                    <CommentsList key={post.id} postId={post.id} />
                </div>
            )}
        </div>
    );
}
