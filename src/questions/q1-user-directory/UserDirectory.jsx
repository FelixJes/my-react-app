// Question 1: User Directory
// See README.md in this folder for the requirements.

import { useState, useEffect, useMemo } from 'react';

export default function UserDirectory() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");



  useEffect(() => {
    const abortController = new AbortController();
    async function fetchUser() {
      try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users", { signal: abortController.signal });
        if (!response.ok) throw new Error("Failed to fetch user");
        const data = await response.json();
        setUsers(data);
      } catch (error) {
        if (error.name === "AbortError") return;
        setError(error)
      } finally {
        if (!abortController.signal.aborted) setLoading(false)
      }
    }
    fetchUser();
    return () => abortController.abort();
  }, []);

  function searchHandler(event) {
    setSearch(event.target.value);
  }

  const filteredUsers =
    useMemo(() => {
      return users.filter((user) => user.name.toLowerCase().includes(search.toLowerCase()));
    }, [search, users]);

  if (loading) return <p>loading...</p>
  if (error) return <p>{error.message}</p>
  return (<>
    <h1>User Directory</h1>
    <input type="text" placeholder="Search user..." onChange={searchHandler} value={search} />
    {filteredUsers.length > 0 ?
      filteredUsers.map((user) => {
        return <div key={user.id} style={{
          border: '1px solid #ccc',
          margin: '10px',
          padding: '10px',
          borderRadius: '5px'
        }}>
          <p>{user.name}</p>
          <p>{user.email}</p>
          <p>{user.company.name}</p>
        </div>
      }) : <p>No users found</p>
    }
    <p>Showing {filteredUsers.length} of {users.length} users</p>
  </>)
}
