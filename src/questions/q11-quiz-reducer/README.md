# Question 11: Timed Quiz with useReducer

**Level:** Mid · **Interview time:** 45 minutes (first try: up to 75)

## Scenario

This is a live coding interview. The interviewer says:

> "Build a short quiz with a timer. Several values change together, so I'd like all the state in one
> `useReducer`. Start with the reducer, and talk me through your decisions."

## What you are given

- `questions.js`: five questions. Don't change it.
- `quizReducer.js`: the initial state and an empty reducer.
- `QuizApp.jsx`: the component you render. `src/App.jsx` already shows it.
- `quiz.css`: ready-made styles. Classes: `quiz`, `quiz-header`, `quiz-timer` (add `low`),
  `quiz-options`, `quiz-option`, `quiz-actions`, `quiz-result` (add `correct` or `wrong`), and
  `primary` for the main button.
- `checkReducer.js`: tests for Part 1.

## Part 1: the reducer (about 15 minutes)

The state has this shape. Don't add anything to it:

```js
{
    status: 'idle',      // 'idle' | 'active' | 'finished'
    index: 0,            // position of the question on screen
    answers: {},         // { [questionId]: optionIndex }
    secondsLeft: 60,
}
```

| Action | Payload | What it does |
|---|---|---|
| `started` | none | Starts a new quiz from `idle` or `finished`, with everything reset. |
| `answered` | `{ questionId, optionIndex }` | Saves the answer. The user can change it. |
| `next` | none | Goes to the next question. On the last one, finishes the quiz. |
| `previous` | none | Goes back one question and keeps the answers. |
| `ticked` | none | Takes one second off. At 0, finishes the quiz. |

Rules:
1. Never change the old state. Return a new object.
2. If an action isn't allowed, **return the same state**. Examples: `started` during a quiz,
   `next` without an answer, `previous` on the first question, or anything except `started` when the
   quiz isn't active.
3. An unknown action type throws an error with the type in its message.
4. `getScore(state)` works out the score from `answers`. The score is **not** in the state.

Run the tests from the project folder:

```bash
node src/questions/q11-quiz-reducer/checkReducer.js
```

## Part 2: the screens (about 15 minutes)

5. **Idle:** a title and a **Start** button.
6. **Active:** "Question 2 of 5", the time left, the question and its options. The chosen option is
   highlighted and has `aria-pressed="true"`.
7. **Previous** is disabled on the first question. **Next** is disabled until the question has an
   answer, and says **Finish** on the last question.
8. **Finished:** "You scored 3 out of 5". Under it, list every question with the user's answer and
   the correct answer. A question with no answer says **"Not answered"**. A **Try again** button
   starts a new quiz.

## Part 3: the timer (about 10 minutes)

9. While the quiz is active, dispatch `ticked` once a second. Use one `useEffect`.
10. Only one timer runs at a time, and it stops when the quiz finishes.
11. In the last 10 seconds, the time is shown in red.

## Rules

- One `useReducer` holds all the state. No `useState`.
- The reducer is pure: no timers, no `Date.now()`, no `localStorage`.
- Use `useEffect` only for the timer (and for saving, in the bonus).
- No new libraries.

## Bonus: a likely follow-up

"The user refreshes the page and loses their quiz. Fix it." Save the state to `localStorage`, and
load it with the **third argument** of `useReducer`. Broken or missing data must not crash the app.

## How to test the screens

1. Choose the **first** option of a question. Next becomes enabled.
2. Answer question 1, go to question 2, then go back. Your answer is still highlighted.
3. Watch the timer for 10 seconds. It drops by exactly 1 each second.
4. Answer two questions and let the time run out. The results appear, and the others say
   "Not answered".
5. Click **Try again**. The timer is at 60 and no option is highlighted.

To test the end of the timer faster, set `QUIZ_SECONDS` to 5 for a moment, then change it back.

## What the interviewer looks for

- The rules live in the reducer, not only in disabled buttons.
- Actions describe **what happened** (`answered`), not which field to set (`setAnswers`).
- Nothing in the state can be calculated from the rest of it.
- The timer is cleaned up.
- You explain your choices while you code. Practise saying them out loud.

## Questions you'll be asked

- When do you choose `useReducer` over `useState`?
- Why must a reducer be pure? What would you notice in Strict Mode if it weren't?
- What happens when a reducer returns the same state object?
- Why isn't `secondsLeft` a dependency of your timer effect?
- `useReducer` or Redux Toolkit: how do you decide?
- How would you give `dispatch` to deeply nested components?

## When you're done

Tell me. I'll review the code and ask follow-up questions.
