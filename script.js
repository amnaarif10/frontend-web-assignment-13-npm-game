const readlineSync = require('readline-sync');
const chalk = require('chalk');

const quizQuestions = [
  {
    question: '1. Which HTML tag is used to create a hyperlink?',
    options: ['<link>', '<a>', '<href>', '<url>'],
    answer: 2,
  },
  {
    question: '2. Which CSS property controls text size?',
    options: ['text-style', 'font-size', 'text-size', 'font-weight'],
    answer: 2,
  },
  {
    question: '3. Which keyword declares a block-scoped constant in JavaScript?',
    options: ['var', 'let', 'const', 'static'],
    answer: 3,
  },
  {
    question: '4. Which method adds an item to the end of a JavaScript array?',
    options: ['push()', 'pop()', 'shift()', 'slice()'],
    answer: 1,
  },
  {
    question: '5. Which symbol is used for single-line comments in JavaScript?',
    options: ['/* */', '<!-- -->', '//', '#'],
    answer: 3,
  },
  {
    question: '6. What does DOM stand for in web development?',
    options: [
      'Document Object Model',
      'Data Object Management',
      'Digital Ordinance Model',
      'Desktop Oriented Mode',
    ],
    answer: 1,
  },
  {
    question: '7. Which CSS layout system works in two dimensions (rows and columns)?',
    options: ['Flexbox', 'Grid', 'Float', 'Inline'],
    answer: 2,
  },
  {
    question: '8. Which HTTP status code means "Not Found"?',
    options: ['200', '301', '404', '500'],
    answer: 3,
  },
  {
    question: '9. Which keyword is used to wait for a Promise inside an async function?',
    options: ['wait', 'defer', 'await', 'pause'],
    answer: 3,
  },
  {
    question: '10. Which command initializes a new Node.js project in a folder?',
    options: ['npm start', 'npm init', 'node new', 'npm build'],
    answer: 2,
  },
];

console.log(chalk.bold.cyan('\n=== Welcome to the Digital Quiz Game ===\n'));

let score = 0;

for (let i = 0; i < quizQuestions.length; i++) {
  const current = quizQuestions[i];
  console.log(chalk.yellow(current.question));

  const userChoiceIndex = readlineSync.keyInSelect(
    current.options,
    'Choose your answer (1-4): ',
    { cancel: false }
  );

  const selectedNumber = userChoiceIndex + 1;

  if (selectedNumber === current.answer) {
    score++;
    console.log(chalk.green.bold('✔ Correct!\n'));
  } else {
    const correctText = current.options[current.answer - 1];
    console.log(
      chalk.red.bold(`✘ Incorrect! Correct answer: ${current.answer}. ${correctText}\n`)
    );
  }
}

console.log(chalk.bold.cyan('=== Quiz Finished ==='));
console.log(chalk.bold(`Final Score: ${score} / ${quizQuestions.length}`));

if (score >= 8) {
  console.log(chalk.green.bold('Result Message: Outstanding job! You nailed the quiz.'));
} else if (score >= 5) {
  console.log(chalk.yellow.bold('Result Message: Good effort! Keep practicing to get an even higher score.'));
} else {
  console.log(chalk.red.bold('Result Message: Needs more practice. Review the concepts and try again!'));
}