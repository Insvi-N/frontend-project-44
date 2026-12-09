
import runGame from '../index.js';
import getRandomInt from '../utils.js';

const taskDescription = 'What is the result of the expression?'
const gameMath = () => {
  const firstNumber = getRandomInt(0, 99);
  const secondNumber = getRandomInt(0, 99);
  const operators = ['+', '-', '*'];
  const operator = operators[getRandomInt(0, operators.length - 1)];
    
  let correctAnswer;

  switch (operator) {
    case '+':
      correctAnswer = firstNumber + secondNumber;
      break;
    case '-':
      correctAnswer = firstNumber - secondNumber;
      break;
    case '*':
      correctAnswer = firstNumber * secondNumber;
      break;
  }
  const question = `${firstNumber} ${operator} ${secondNumber}`

  return {
    question,
    correctAnswer
  }

}

const runCalcGame = () => {
  runGame(taskDescription, gameMath);
};

export default runCalcGame;