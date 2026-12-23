export default function UserList({ userData, selectedUserId, onSelect }) {

    return <>
        {userData.length === 0 ? <p>No Users Found</p> : userData.map((user) => (<div key={user.id}
            className={user.id === selectedUserId ? 'user selectedUser' : 'user'}
            onClick={() => onSelect(user.id)}>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>))}
    </>;
}