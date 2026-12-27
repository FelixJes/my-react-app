import { useState } from 'react';
import { useUpdatePostTitleMutation } from './postsApi';
import { getErrorMessage } from './getErrorMessage';
import CommentsList from './CommentsList';

// One post. Its own component so each post has its own editing state.
export default function PostItem({ post, userId, isOpen, onToggle }) {
    const [isEditing, setIsEditing] = useState(false);
    const [draftTitle, setDraftTitle] = useState('');
    const [saveError, setSaveError] = useState(null);
    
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

        // Close the editor at once: the optimistic update already shows the new title.
        setIsEditing(false);
        setSaveError(null);
        try {
            await updatePostTitle({ id: post.id, title: trimmed, userId }).unwrap();
        } catch (error) {
            // onQueryStarted has already put the old title back.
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
                        autoFocus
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
                    <CommentsList selectedPostId={post.id} />
                </div>
            )}
        </div>
    );
}
