// Tests for quizReducer.js. Don't change this file.
// Run from the project folder:  node src/questions/q11-quiz-reducer/checkReducer.js
import assert from 'node:assert/strict';
import { questions } from './questions.js';
import { initialState, quizReducer, getScore, QUIZ_SECONDS } from './quizReducer.js';

// Frozen state: a reducer that changes it directly throws a TypeError.
function freeze(value) {
    if (value && typeof value === 'object' && !Object.isFrozen(value)) {
        Object.freeze(value);
        Object.values(value).forEach(freeze);
    }
    return value;
}

const run = (state, ...actions) =>
    actions.reduce((current, action) => freeze(quizReducer(current, freeze(action))), freeze(state));

const start = { type: 'started' };
const next = { type: 'next' };
const previous = { type: 'previous' };
const tick = { type: 'ticked' };
const answer = (questionId, optionIndex) => ({ type: 'answered', payload: { questionId, optionIndex } });
const answerAll = (pick) => questions.flatMap((q) => [answer(q.id, pick(q)), next]);

const active = { ...initialState, status: 'active' };
const finished = { status: 'finished', index: 4, answers: { q1: 1 }, secondsLeft: 12 };

const tests = {
    'started: goes from idle to active': () =>
        assert.deepEqual(run(initialState, start), active),
    'started: after finishing, clears the old quiz': () =>
        assert.deepEqual(run(finished, start), active),
    'started: ignored while the quiz is active': () => {
        const state = freeze({ ...active, index: 2, secondsLeft: 30 });
        assert.equal(run(state, start), state);
    },
    'answered: saves the chosen option': () =>
        assert.deepEqual(run(active, answer('q1', 0)).answers, { q1: 0 }),
    'answered: can be changed, and keeps the other answers': () =>
        assert.deepEqual(run(active, answer('q1', 0), answer('q2', 3), answer('q1', 1)).answers, { q1: 1, q2: 3 }),
    'answered: ignored when the quiz is not active': () => {
        assert.equal(run(initialState, answer('q1', 0)), initialState);
        assert.equal(run(finished, answer('q1', 0)), finished);
    },
    'next: moves on after an answer, including option 0': () =>
        assert.equal(run(active, answer('q1', 0), next).index, 1),
    'next: ignored if the question has no answer': () =>
        assert.equal(run(active, next), active),
    'next: on the last question, finishes the quiz': () => {
        const state = run(active, ...answerAll((q) => q.answer));
        assert.equal(state.status, 'finished');
        assert.equal(state.index, questions.length - 1);
    },
    'previous: goes back and keeps the answers': () => {
        const state = run(active, answer('q1', 1), next, previous);
        assert.equal(state.index, 0);
        assert.deepEqual(state.answers, { q1: 1 });
    },
    'previous: ignored on the first question': () =>
        assert.equal(run(active, previous), active),
    'next and previous: ignored when finished': () => {
        assert.equal(run(finished, next), finished);
        assert.equal(run(finished, previous), finished);
    },
    'ticked: takes one second off': () =>
        assert.equal(run(active, tick).secondsLeft, QUIZ_SECONDS - 1),
    'ticked: finishes at 0 and keeps the answers': () => {
        const state = run({ ...active, answers: { q1: 1 }, secondsLeft: 1 }, tick);
        assert.deepEqual(state, { ...active, status: 'finished', answers: { q1: 1 }, secondsLeft: 0 });
    },
    'ticked: ignored when the quiz is not active': () => {
        assert.equal(run(initialState, tick), initialState);
        assert.equal(run(finished, tick), finished);
    },
    'unknown action: throws an error with the type in its message': () =>
        assert.throws(() => run(active, { type: 'startd' }), /startd/),
    'getScore: counts correct answers, not all answers': () => {
        assert.equal(getScore(run(active, ...answerAll((q) => q.answer))), 5);
        assert.equal(getScore({ ...finished, answers: { q1: 1, q2: 0, q3: 0 } }), 2);
        assert.equal(getScore(initialState), 0);
    },
};

let failed = 0;
for (const [name, test] of Object.entries(tests)) {
    try {
        test();
        console.log(`PASS  ${name}`);
    } catch (error) {
        failed += 1;
        console.log(`FAIL  ${name}\n      ${error.message.split('\n').filter(Boolean).slice(0, 6).join('\n      ')}`);
    }
}
console.log(`\n${Object.keys(tests).length - failed} of ${Object.keys(tests).length} passed`);
process.exitCode = failed ? 1 : 0;
