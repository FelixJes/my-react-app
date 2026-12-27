import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

export const postsApi = createApi(
    {
        reducerPath: "postsApi",
        baseQuery: fetchBaseQuery({
            baseUrl: 'https://jsonplaceholder.typicode.com'
        }),
        endpoints: (builder) => ({
            getPostsByUser: builder.query({
                query: (id) => `posts?userId=${id}`,
            }),
            getUsers: builder.query({
                query: () => 'users'
            }),
            getCommentsByPost: builder.query({
                query: (id) => `comments?postId=${id}`,
            }),
            // userId is not sent to the server. It tells onQueryStarted which
            // cached list (getPostsByUser(userId)) holds this post.
            updatePostTitle: builder.mutation({
                query: ({ id, title }) => ({
                    url: `postzs/${id}`,
                    method: 'PATCH',
                    body: { title },
                }),
                // Optimistic update: change the cache now, undo it if the request fails.
                // No invalidatesTags: the fake API doesn't save, so a refetch would
                // bring the old title back.
                async onQueryStarted({ id, title, userId }, { dispatch, queryFulfilled }) {
                    const patch = dispatch(
                        postsApi.util.updateQueryData('getPostsByUser', userId, (draft) => {
                            const post = draft.find((p) => p.id === id);
                            if (post) post.title = title;
                        })
                    );
                    try {
                        await queryFulfilled;
                    } catch {
                        patch.undo();
                    }
                },
            }),
        }),
    }
);

export const {
    useGetPostsByUserQuery,
    useGetUsersQuery,
    useGetCommentsByPostQuery,
    useUpdatePostTitleMutation,
} = postsApi;
export default postsApi;