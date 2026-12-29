import { questions } from './questions';

export default function QuestionScreen({ state, dispatch }) {
    const { index, answers, secondsLeft } = state;
    const question = questions[index];
    const chosen = answers[question.id]; // undefined until the user picks an option
    const isLast = index === questions.length - 1;

    return (
        <div className="quiz">
            <div className="quiz-header">
                <span>Question {index + 1} of {questions.length}</span>
                <span className={secondsLeft <= 10 ? 'quiz-timer low' : 'quiz-timer'}>
                    {secondsLeft}s left
                </span>
            </div>

            <h2>{question.text}</h2>

            <div className="quiz-options">
                {question.options.map((option, optionIndex) => (
                    <button
                        key={option}
                        type="button"
                        className="quiz-option"
                        aria-pressed={chosen === optionIndex}
                        onClick={() => dispatch({
                            type: 'answered',
                            payload: { questionId: question.id, optionIndex },
                        })}
                    >
                        {option}
                    </button>
                ))}
            </div>

            <div className="quiz-actions">
                <button
                    type="button"
                    disabled={index === 0}
                    onClick={() => dispatch({ type: 'previous' })}
                >
                    Previous
                </button>
                {/* Not !chosen: option 0 is a valid answer */}
                <button
                    type="button"
                    className="primary"
                    disabled={chosen === undefined}
                    onClick={() => dispatch({ type: 'next' })}
                >
                    {isLast ? 'Finish' : 'Next'}
                </button>
            </div>
        </div>
    );
}
