// Quiz data for Question 11. Don't change this file.
// answer is the index of the correct option.

export const questions = [
  {
    id: 'q1',
    text: 'What does useReducer return?',
    options: ['Only the state', 'The state and a dispatch function', 'A store', 'The state and a setter for each field'],
    answer: 1,
  },
  {
    id: 'q2',
    text: 'What does typeof null give in JavaScript?',
    options: ['"null"', '"undefined"', '"object"', '"number"'],
    answer: 2,
  },
  {
    id: 'q3',
    text: 'Which array method changes the original array?',
    options: ['sort', 'map', 'filter', 'slice'],
    answer: 0,
  },
  {
    id: 'q4',
    text: 'When does the cleanup function of an effect with [] dependencies run in production?',
    options: ['After every render', 'Before the first render', 'Never', 'When the component unmounts'],
    answer: 3,
  },
  {
    id: 'q5',
    text: 'What is a good key for a list of users from an API?',
    options: ['The array index', 'user.id', 'Math.random()', 'user.age'],
    answer: 1,
  },
];
