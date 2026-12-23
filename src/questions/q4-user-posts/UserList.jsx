import useFetch from './useFetch.js'

export default function UserList({ userData, selectedUserId }) {



    return <>
        {userData.length === 0 ? <p>No Users Found</p> : userData.map((user) => (<div key={user.id}>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </div>))}
    </>;
}