// The state shape and actions are described in README.md.
// Keep the .js in this import: checkReducer.js runs outside Vite and needs it.
import { questions } from './questions.js';

const numQuestions = questions.length;

export const QUIZ_SECONDS = 60;

export const initialState = {
    status: 'idle', // 'idle' | 'active' | 'finished'
    index: 0, // position of the question on screen
    answers: {}, // { [questionId]: optionIndex }
    secondsLeft: QUIZ_SECONDS,
};

// An action that isn't allowed returns the same state, so React has nothing to update.
export function quizReducer(state, action) {
    switch (action.type) {
        case 'started':
            if (state.status === 'active') return state;
            // initialState, not state: this also clears the old answers and index
            return { ...initialState, status: 'active' };
        case 'answered':
            if (state.status !== 'active') return state;
            return {
                ...state,
                answers: {
                    ...state.answers,
                    [action.payload.questionId]: action.payload.optionIndex
                }
            };
        case 'next': {
            if (state.status !== 'active') return state;
            const question = questions[state.index];
            // Compare with undefined, because option 0 is a valid answer
            if (state.answers[question.id] === undefined) return state;
            if (state.index === numQuestions - 1) return { ...state, status: 'finished' };
            return {
                ...state,
                index: state.index + 1
            };
        }
        case 'previous':
            if (state.status !== 'active') return state;
            if (state.index === 0) return state;
            return {
                ...state,
                index: state.index - 1
            };
        case 'ticked': {
            if (state.status !== 'active') return state;
            const secondsLeft = state.secondsLeft - 1;
            return {
                ...state,
                secondsLeft,
                // Finish in the same step that reaches 0
                status: secondsLeft === 0 ? 'finished' : state.status
            };
        }
        default:
            throw new Error(`Unknown action: ${action.type}`);
    }
}

// Derived from the state, so it is not stored in it.
export function getScore(state) {
    return questions.filter((question) => state.answers[question.id] === question.answer).length;
}
