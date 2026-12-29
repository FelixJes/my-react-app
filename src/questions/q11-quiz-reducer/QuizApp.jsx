import { useEffect, useReducer } from 'react';
import { questions } from './questions';
import { quizReducer, initialState, QUIZ_SECONDS } from './quizReducer';
import QuestionScreen from './QuestionScreen';
import ResultsScreen from './ResultsScreen';
import './quiz.css';

export default function QuizApp() {
    const [state, dispatch] = useReducer(quizReducer, initialState);
    const { status } = state;

    // One interval for the whole quiz. It depends only on status, so a tick doesn't restart it.
    useEffect(() => {
        if (status !== 'active') return;
        const timerId = setInterval(() => dispatch({ type: 'ticked' }), 1000);
        return () => clearInterval(timerId);
    }, [status]);

    if (status === 'active') return <QuestionScreen state={state} dispatch={dispatch} />;
    if (status === 'finished') return <ResultsScreen state={state} dispatch={dispatch} />;

    return (
        <div className="quiz">
            <h1>JavaScript and React quiz</h1>
            <p>{questions.length} questions, {QUIZ_SECONDS} seconds.</p>
            <button type="button" className="primary" onClick={() => dispatch({ type: 'started' })}>
                Start
            </button>
        </div>
    );
}
