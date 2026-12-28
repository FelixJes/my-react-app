import { nanoid } from '@reduxjs/toolkit';
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'

// Puts a post at the top of its author's cached list.
async function addToTop(dispatch, post) {
    // updateQueryData does nothing if the list was never loaded, so load it first.
    // If it's already in the cache, this sends no request.
    await dispatch(postApi.endpoints.getPosts.initiate(post.userId, { subscribe: false }));
    dispatch(postApi.util.updateQueryData('getPosts', post.userId, (draft) => [
        post,
        ...draft.filter((entry) => entry.id !== post.id),
    ]));
}

export const postApi = createApi({
    reducerPath: 'postApi',
    baseQuery: fetchBaseQuery({
        baseUrl: 'https://jsonplaceholder.typicode.com'
    }),
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => '/users',
        }),
        getPosts: builder.query({
            query: (userId) => `/posts?userId=${userId}`
        }),
        addPost: builder.mutation({
            query: (newPost) => ({
                url: '/posts',
                method: 'POST',
                body: newPost
            }),
            // Pessimistic: wait for the server's reply, then put it in the cache.
            async onQueryStarted(newPost, { dispatch, queryFulfilled }) {
                let saved;
                try {
                    ({ data: saved } = await queryFulfilled);
                } catch {
                    return; // the cache hasn't changed, and PostForm shows the error
                }
                // The API returns id 101 for every new post, so give each one its own id.
                // isLocal marks a post that the server doesn't really have.
                await addToTop(dispatch, { ...saved, id: `new-${nanoid()}`, isLocal: true });
            },
        }),
        updatePost: builder.mutation({
            // The server never stored a local post, so a PUT would always give a 404.
            // Skip the request for those and only update the cache.
            queryFn: ({ post }, _api, _extraOptions, baseQuery) =>
                post.isLocal
                    ? { data: post }
                    : baseQuery({ url: `/posts/${post.id}`, method: 'PUT', body: post }),
            // previousUserId is not sent to the server. It tells us which list the post is in now.
            async onQueryStarted({ previousUserId }, { dispatch, queryFulfilled }) {
                let saved;
                try {
                    ({ data: saved } = await queryFulfilled);
                } catch {
                    return;
                }

                if (saved.userId === previousUserId) {
                    dispatch(postApi.util.updateQueryData('getPosts', previousUserId, (draft) => {
                        const post = draft.find((entry) => entry.id === saved.id);
                        if (post) Object.assign(post, saved);
                    }));
                    return;
                }

                // The author changed: move the post to the other list
                await addToTop(dispatch, saved);
                dispatch(postApi.util.updateQueryData('getPosts', previousUserId, (draft) =>
                    draft.filter((entry) => entry.id !== saved.id)
                ));
            },
        }),
    })
})

export const { useGetUsersQuery, useGetPostsQuery, useAddPostMutation, useUpdatePostMutation } = postApi;