
import runGame from '../index.js';
import getRandomInt from '../utils.js';

const taskDescription = 'What number is missing in the progression?'
const gameMath = () => {
  const firstNumber = getRandomInt(0, 99);
  const progressionStep = getRandomInt(1, 10);
  const progressionLength = getRandomInt(5, 10);

  const progression = [];

  let currentNumber = firstNumber;

  for (let i = 0; i < progressionLength; i += 1) {
    progression.push(currentNumber);
    currentNumber += progressionStep;
  }

  const hiddenIndex = getRandomInt(0, progression.length - 1);

  const correctAnswer = progression[hiddenIndex];

  progression[hiddenIndex] = '..';

  const question = progression.join(' ');

  return {
    question,
    correctAnswer
  }

}

const runProgressionGame = () => {
  runGame(taskDescription, gameMath);
};

export default runProgressionGame;