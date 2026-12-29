import { useReducer, useState } from 'react';
import './team.css'
import useFetch from './useFetch'
import { USERS_URL } from './userUrls'
import UserList from './UserList';
import { initialTeamState, teamReducer } from './teamReducer';
import UserDetails from './UserDetails';
import Team from './Team';

export default function TeamApp() {
  const url = USERS_URL;
  const { data, error, loading } = useFetch(url);
  const users = data?.users;
  const [state, dispatch] = useReducer(teamReducer, initialTeamState);
  return (
    <main className="team-app">
      <h1>Team Builder</h1>
      <div className='team-layout'>
        <UserList users={users} error={error} loading={loading} selectedUserId={state.selectedId} dispatch={dispatch}></UserList>
        <section className="user-details">
          {state.selectedId ? <UserDetails key={state.selectedId} users={users} selectedUserId={state.selectedId} state={state} dispatch={dispatch}></UserDetails> : <p>Select a person to see their profile</p>}
        </section>
        <Team users={users} state={state} dispatch={dispatch}></Team>
      </div>
    </main>
  )
}
