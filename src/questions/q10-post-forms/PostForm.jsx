import { useForm, useWatch } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { postSchema, BODY_MAX } from './postSchema';
import { getErrorMessage } from './getErrorMessage';

// Used for both Create and Edit. It doesn't know which request is sent:
// the parent passes onSubmit, which must return a promise that rejects on failure.
export default function PostForm({ heading, defaultValues, users, onSubmit, onCancel, requireChanges = false }) {
    const {
        register,
        handleSubmit,
        control,
        trigger,
        setError,
        formState: { errors, isSubmitting, isDirty, isSubmitted, touchedFields },
    } = useForm({
        resolver: zodResolver(postSchema),
        mode: 'onTouched', // first error on blur, then update on every key
        defaultValues,
    });

    // Count the trimmed text, because that is what the schema checks
    const bodyLength = useWatch({ control, name: 'body' }).trim().length;

    async function submit(values) {
        try {
            await onSubmit(values);
        } catch (error) {
            setError('root.server', { message: `Couldn't save the post: ${getErrorMessage(error)}` });
        }
    }

    // "Body can't be the same as the title" depends on both fields, so check the body
    // again when the title changes, but only once the body may show errors.
    function recheckBody() {
        if (touchedFields.body || isSubmitted) trigger('body');
    }

    return (
        <form className="post-form" onSubmit={handleSubmit(submit)}>
            <h2>{heading}</h2>

            <div className="field">
                <label htmlFor="post-title">Title</label>
                <input
                    id="post-title"
                    type="text"
                    autoFocus
                    aria-invalid={errors.title ? 'true' : 'false'}
                    aria-describedby={errors.title ? 'post-title-error' : undefined}
                    {...register('title', { onChange: recheckBody })}
                />
                {errors.title && <p id="post-title-error" className="field-error">{errors.title.message}</p>}
            </div>

            <div className="field">
                <label htmlFor="post-body">Body</label>
                <textarea
                    id="post-body"
                    aria-invalid={errors.body ? 'true' : 'false'}
                    aria-describedby={errors.body ? 'post-body-error' : undefined}
                    {...register('body')}
                />
                {errors.body && <p id="post-body-error" className="field-error">{errors.body.message}</p>}
                <p className={bodyLength > BODY_MAX ? 'char-count over' : 'char-count'}>
                    {bodyLength} / {BODY_MAX}
                </p>
            </div>

            <div className="field">
                <label htmlFor="post-author">Author</label>
                <select
                    id="post-author"
                    aria-invalid={errors.userId ? 'true' : 'false'}
                    aria-describedby={errors.userId ? 'post-author-error' : undefined}
                    {...register('userId')}
                >
                    <option value="">Choose an author</option>
                    {users.map((user) => (
                        <option key={user.id} value={user.id}>{user.name}</option>
                    ))}
                </select>
                {errors.userId && <p id="post-author-error" className="field-error">{errors.userId.message}</p>}
            </div>

            {errors.root?.server && <p className="form-error" role="alert">{errors.root.server.message}</p>}

            {/* Keep focus in the field on mouse down. Otherwise a new error message
                could appear, move the buttons, and make the click miss them. */}
            <div className="form-actions" onMouseDown={(event) => event.preventDefault()}>
                <button
                    type="button"
                    disabled={isSubmitting}
                    onClick={onCancel}
                >
                    Cancel
                </button>
                <button
                    type="submit"
                    className="primary"
                    disabled={isSubmitting || (requireChanges && !isDirty)}
                >
                    {isSubmitting ? 'Saving...' : 'Save'}
                </button>
            </div>
        </form>
    );
}
