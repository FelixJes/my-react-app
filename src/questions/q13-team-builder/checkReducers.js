// Tests for fetchReducer.js and teamReducer.js. Don't change this file.
// Run from the project folder:  node src/questions/q13-team-builder/checkReducers.js
import assert from 'node:assert/strict'
import { fetchReducer, initialFetchState } from './fetchReducer.js'
import { teamReducer, initialTeamState } from './teamReducer.js'

// Frozen state: a reducer that changes it directly throws a TypeError.
function freeze(value) {
  if (value && typeof value === 'object' && !Object.isFrozen(value)) {
    Object.freeze(value)
    Object.values(value).forEach(freeze)
  }
  return value
}

const runFetch = (state, action) => fetchReducer(freeze(state), freeze(action))
const runTeam = (state, action) => teamReducer(freeze(state), freeze(action))
const team = (selectedId, ...teamIds) => ({ selectedId, teamIds })

const people = { users: [{ id: 1 }] }
const problem = new Error('Status 404')

const tests = {
  'fetch started: clears old data and starts loading': () =>
    assert.deepEqual(runFetch({ data: people, loading: false, error: null }, { type: 'started' }), initialFetchState),
  'fetch started: clears an old error': () =>
    assert.deepEqual(runFetch({ data: null, loading: false, error: 'old error' }, { type: 'started' }), initialFetchState),
  'fetch loaded: saves the data and stops loading': () =>
    assert.deepEqual(runFetch({ ...initialFetchState }, { type: 'loaded', payload: people }), { data: people, loading: false, error: null }),
  'fetch failed: saves the error and stops loading': () => {
    const state = fetchReducer(freeze({ ...initialFetchState }), { type: 'failed', payload: problem })
    assert.equal(state.error, problem)
    assert.equal(state.loading, false)
    assert.equal(state.data, null)
  },
  'fetch: an unknown action throws an error': () =>
    assert.throws(() => runFetch({ ...initialFetchState }, { type: 'Loaded' }), 'expected an error for the action "Loaded"'),

  'team selected: saves the id and keeps the team': () =>
    assert.deepEqual(runTeam(team(null, 2), { type: 'selected', payload: 5 }), team(5, 2)),
  'team closed: clears the selection and keeps the team': () =>
    assert.deepEqual(runTeam(team(5, 2), { type: 'closed' }), team(null, 2)),
  'team added: adds the id to the end': () =>
    assert.deepEqual(runTeam(team(5, 2), { type: 'added', payload: 5 }), team(5, 2, 5)),
  'team added: a third person still fits': () =>
    assert.deepEqual(runTeam(team(7, 2, 5), { type: 'added', payload: 7 }), team(7, 2, 5, 7)),
  'team added: ignored if already in the team': () => {
    const state = team(2, 2, 5)
    assert.equal(runTeam(state, { type: 'added', payload: 2 }), state)
  },
  'team added: ignored if the team is full': () => {
    const state = team(8, 2, 5, 7)
    assert.equal(runTeam(state, { type: 'added', payload: 8 }), state)
  },
  'team removed: removes only that id and keeps the selection': () =>
    assert.deepEqual(runTeam(team(5, 2, 5, 7), { type: 'removed', payload: 5 }), team(5, 2, 7)),
  'team: an unknown action throws an error': () =>
    assert.throws(() => runTeam({ ...initialTeamState }, { type: 'Added' }), 'expected an error for the action "Added"'),
}

let passed = 0
for (const [name, test] of Object.entries(tests)) {
  try {
    test()
    passed++
    console.log(`PASS  ${name}`)
  } catch (error) {
    console.log(`FAIL  ${name}\n      ${error.message.split('\n').join('\n      ')}`)
  }
}
console.log(`\n${passed} of ${Object.keys(tests).length} tests passed`)
if (passed < Object.keys(tests).length) process.exitCode = 1
