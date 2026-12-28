import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const postsApi = createApi({
    reducerPath: 'postsApi',
    baseQuery: fetchBaseQuery({ baseUrl: 'https://jsonplaceholder.typicode.com' }),
    // Support agents must never look at old data, so don't keep it around.
    keepUnusedDataFor: 60,
    endpoints: (builder) => ({
        getUsers: builder.query({
            query: () => 'users',
        }),
        getPostsByUser: builder.query({
            query: (userId) => `posts?userId=${userId}`,
        }),
        getCommentsByPost: builder.query({
            query: (postId) => `comments?postId=${postId}`,
        }),
        updatePostTitle: builder.mutation({
            query: ({ id, title }) => ({
                url: `posts/${id}`,
                method: 'PATCH',
                body: { title },
            }),
            // Show the new title at once, and put the old one back if the request fails.
            async onQueryStarted({ id, title, userId }, { dispatch, queryFulfilled }) {
                const patch = dispatch(
                    postsApi.util.updateQueryData('getPostsByUser', userId, (draft) => {
                        const post = draft.find((p) => p.id === id);
                        if (post) post.title = title;
                    })
                );
                try {
                    await queryFulfilled;
                } catch (error) {
                    patch.undo();
                }
            },
        }),
    }),
});

export const {
    useGetUsersQuery,
    useGetPostsByUserQuery,
    useGetCommentsByPostQuery,
    useUpdatePostTitleMutation,
} = postsApi;
