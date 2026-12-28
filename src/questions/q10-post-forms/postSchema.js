import { z } from 'zod';

export const BODY_MAX = 500;

// All validation rules and messages for the Create / Edit form live here.
export const postSchema = z
    .object({
        title: z
            .string()
            .trim()
            .min(5, 'Title must be at least 5 characters')
            .max(80, 'Title must be 80 characters or fewer'),
        body: z
            .string()
            .trim()
            .min(20, 'Body must be at least 20 characters')
            .max(BODY_MAX, `Body must be ${BODY_MAX} characters or fewer`),
        // A <select> gives a string. Check it isn't empty first, because Number('') is 0.
        userId: z
            .string()
            .min(1, 'Choose an author')
            .transform(Number),
    })
    .refine((post) => post.title.toLowerCase() !== post.body.toLowerCase(), {
        message: "Body can't be the same as the title",
        path: ['body'], // show the message under Body, not on the whole form
    });
