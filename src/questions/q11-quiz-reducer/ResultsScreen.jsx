import { questions } from './questions';
import { getScore } from './quizReducer';

export default function ResultsScreen({ state, dispatch }) {
    const { answers } = state;

    return (
        <div className="quiz">
            <h1>You scored {getScore(state)} out of {questions.length}</h1>

            {questions.map((question) => {
                const chosen = answers[question.id];
                const isCorrect = chosen === question.answer;
                return (
                    <div key={question.id} className={isCorrect ? 'quiz-result correct' : 'quiz-result wrong'}>
                        <h2>{question.text}</h2>
                        <p>Your answer: {question.options[chosen] ?? 'Not answered'}</p>
                        <p>Correct answer: {question.options[question.answer]}</p>
                    </div>
                );
            })}

            <button type="button" className="primary" onClick={() => dispatch({ type: 'started' })}>
                Try again
            </button>
        </div>
    );
}
