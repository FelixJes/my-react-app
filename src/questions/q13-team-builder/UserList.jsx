// Part 2: show the people as buttons, and highlight the selected one.
// Decide which props this component needs.

export default function UserList({ users, loading, error, selectedUserId, dispatch }) {

  if (error) return <p className="error">Error : {error.message}</p>
  if (loading || !users) return <p>Loading users...</p>

  if (users.length === 0) return <p>No users found</p>

  return (<ul className="user-list">
    {users.map((user) => (
      <li key={user.id}>
        <button className={selectedUserId === user.id ? 'selected' : ''} aria-pressed={selectedUserId === user.id}
          onClick={() => dispatch({ type: 'selected', payload: user.id })}>{user.firstName} {user.lastName}</button>
      </li>
    ))}
  </ul>)
}
