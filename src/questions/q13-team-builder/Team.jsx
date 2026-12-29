// Part 3: show the team members, each with a Remove button.
// Decide which props this component needs.

import { MAX_TEAM_SIZE } from "./teamReducer";

export default function Team({ users, state, dispatch }) {

  const getMembers = (id) => users.find(user => user.id === id);
  return (<section className="team-panel">
    <h2>Your Team ({state.teamIds.length} of {MAX_TEAM_SIZE})</h2>
    {state.teamIds.length === 0 ? <p>No one in your team yet</p> : <ul className="team-members">
      {state.teamIds.map((id) => {
        const member = getMembers(id)
        return (
          <li key={id}>
            <span>{member.firstName} {member.lastName}</span>
            <button onClick={() => dispatch({ type: 'removed', payload: id })}>Remove</button>
          </li>
        )
      })}
    </ul>}
  </section>)
}
