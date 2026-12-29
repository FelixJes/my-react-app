// Part 3: fetch the selected person and show their profile.
// Decide which props this component needs.

import { MAX_TEAM_SIZE } from "./teamReducer";
import useFetch from "./useFetch";
import { getUserUrl } from "./userUrls";

export default function UserDetails({ selectedUserId, state, dispatch }) {
  const url = getUserUrl(selectedUserId);
  const { data: selectedUser, error, loading } = useFetch(url);
  if (error) return <p className="error">Error: {error.message}</p>;
  if (loading || !selectedUser) return <p>Loading user details...</p>;
  const isTeammate = state.teamIds.includes(selectedUserId);
  const isMax = state.teamIds.length >= MAX_TEAM_SIZE;
  return (
    <>
      <h2>{selectedUser.firstName} {selectedUser.lastName}</h2>
      <p>{selectedUser.company.title} - {selectedUser.company.department}</p>
      <p>{selectedUser.email}</p>
      <p>{selectedUser.address.city} - {selectedUser.address.country}</p>
      <button disabled={isTeammate || isMax} onClick={() => dispatch({ type: 'added', payload: selectedUserId })}>{isTeammate ? "Already in team" : isMax ? "Team is full" : "Add to Team"}</button>
      <button onClick={() => dispatch({ type: 'closed' })}>Close</button>
    </>
  )
}