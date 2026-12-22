# Question 1: User Directory

**Level:** Warm-up · **Suggested time:** 30–40 minutes

## Scenario

Your team is building an internal tool. The first screen is a **User Directory**: it loads
users from an API and shows them in a list that can be searched.

## API

```
GET https://jsonplaceholder.typicode.com/users
```

It returns an array of 10 users. Each user has (among other fields):

```json
{
  "id": 1,
  "name": "Leanne Graham",
  "username": "Bret",
  "email": "Sincere@april.biz",
  "company": { "name": "Romaguera-Crona" }
}
```

## Requirements

1. When the component mounts, fetch the users from the API.
2. While the request is in progress, show a **"Loading..."** message.
3. If the request fails, show an **error message**.
   - Note: `fetch` does **not** reject on HTTP errors such as 404 or 500. Handle that case too.
4. When the data arrives, show each user in a list with their **name, email and company name**.
5. Add a **search input** above the list. As the user types, filter the list by **name**.
   The match should ignore case (`"leanne"` matches `"Leanne Graham"`).
6. If no users match the search, show **"No users found"**.
7. Show a count such as **"Showing 3 of 10 users"**.

## Rules

- Use only `useState` and `useEffect`. No libraries such as axios or React Query.
- Write all of it in `UserDirectory.jsx` in this folder. You can split it into
  smaller components in the same folder if you like.
- Each list item needs a correct `key`.

## How to run

1. Render `<UserDirectory />` from `src/App.jsx`. You can replace the starter content there.
2. Run `npm run dev` and open the URL it prints.

## Testing the error state

Change the URL to `https://jsonplaceholder.typicode.com/userzzz` (this returns a 404) and
check that your error message appears.

## When you're done

Tell me, and I'll review your code. Then I'll ask follow-up questions, as in a real interview.
