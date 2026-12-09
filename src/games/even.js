import runGame from '../index.js';
import getRandomInt from '../utils.js';

const taskDescription = 'Answer "yes" if the number is even, otherwise answer "no".'
const gameMath = () => {
  const isEven = (number) => number % 2 === 0;
  const randomInt = getRandomInt(0, 99);
  const correctAnswer = isEven(randomInt) ? 'yes' : 'no';
  const question = `${randomInt}`

  return {
    question,
    correctAnswer
  }

}

const runEvenGame = () => {
  runGame(taskDescription, gameMath);
};

export default runEvenGame;