import { useState } from 'react';
import { useAddPostMutation, useGetUsersQuery, useUpdatePostMutation } from './postApi';
import { getErrorMessage } from './getErrorMessage';
import PostForm from './PostForm';
import PostList from './PostList';

export default function PostScreen() {
    const [userId, setUserId] = useState(null);
    const [openForm, setOpenForm] = useState(null); // null, 'new', or the post being edited
    const { data: users, isLoading, isError, error } = useGetUsersQuery();
    const [addPost] = useAddPostMutation();
    const [updatePost] = useUpdatePostMutation();

    if (isError) return <p>Failed to load users: {getErrorMessage(error)}</p>;
    if (isLoading || !users) return <p>Loading users...</p>;

    const isNew = openForm === 'new';

    // If this throws, PostForm shows the error and stays open
    async function handleSubmit(values) {
        if (isNew) await addPost(values).unwrap();
        else await updatePost({ post: { ...openForm, ...values }, previousUserId: openForm.userId }).unwrap();

        // Close only this form: another one may have been opened during the request
        setOpenForm((current) => (current === openForm ? null : current));
    }

    return (
        <div className="posts-manager">
            <div className="toolbar">
                <label>
                    Show posts by{' '}
                    <select
                        value={userId ?? ''}
                        onChange={(event) => setUserId(Number(event.target.value))}
                    >
                        <option value="" disabled>Choose a user</option>
                        {users.map((user) => (
                            <option key={user.id} value={user.id}>{user.name}</option>
                        ))}
                    </select>
                </label>
                <button type="button" className="primary" onClick={() => setOpenForm('new')}>New post</button>
            </div>

            {/* defaultValues are read once, so the key gives each post its own fresh form.
                The "form-" part keeps it different from PostList's key, which is also a number.
                The schema expects userId as a string, like a <select> gives. */}
            {openForm && (
                <PostForm
                    key={isNew ? 'form-new' : `form-${openForm.id}`}
                    heading={isNew ? 'New post' : 'Edit post'}
                    defaultValues={isNew
                        ? { title: '', body: '', userId: userId ? String(userId) : '' }
                        : { title: openForm.title, body: openForm.body, userId: String(openForm.userId) }}
                    users={users}
                    onSubmit={handleSubmit}
                    onCancel={() => setOpenForm(null)}
                    requireChanges={!isNew}
                />
            )}

            {userId
                ? <PostList key={userId} userId={userId} onEdit={setOpenForm} />
                : <p>Choose a user to see their posts</p>}
        </div>
    );
}
