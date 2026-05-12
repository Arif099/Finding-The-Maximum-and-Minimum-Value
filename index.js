// run `node index.js` in the terminal

// don't remove this line if are using prompt
const prompt = require('prompt-sync')();

const arrayOperations = require('./arrayOperations');

const userInput = prompt('Enter an array of numbers separated by commas: ');

const inputArray = userInput.split(',').map(Number);

console.log(arrayOperations.findMax(inputArray));
console.log(arrayOperations.findMin(inputArray));
