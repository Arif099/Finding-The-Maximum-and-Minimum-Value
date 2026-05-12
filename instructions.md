### Challenge: 

Create a module called `arrayOperations` that contains two functions `findMax` and `findMin`. Each function should take an array of numbers as a parameter and return the maximum and minimum values, respectively. In a separate file, use the `prompt()` function to ask the user to input an array of numbers separated by commas. After receiving the array, the program should calculate the maximum and minimum values using the functions from the `arrayOperations` module and display it using template literals.

#### Instructions:

1. Create a new JavaScript file called `arrayOperations.js`.
2. Inside the `arrayOperations.js` file, create a function called `findMax` that takes one parameter: `inputArray`.
   - Use the `Math.max()` method along with the `spread operator` to find the maximum value in `inputArray`.
   - Return the maximum value.
3. Create another function called `findMin` that takes one parameter: `inputArray`.
   - Use the `Math.min()` method along with the `spread operator` to find the minimum value in `inputArray`.
   - Return the minimum value.
4. Export both functions using the `module.exports` syntax.
5. In another JavaScript file called `index.js`, import the functions from the `arrayOperations` module.
6. Use the `prompt()` function to ask the user to input an array of numbers separated by commas.
7. Convert the user's input into an array of numbers.
8. Call the `findMax` and `findMin` functions, passing the user's array to them.
9. Use template literals to display the calculated maximum and minimum values in a descriptive message using `console.log()`.

#### Example of user input and output:

```
Enter an array of numbers separated by commas: > 3,7,2,11,5
The maximum value in the array [3,7,2,11,5] is 11.
The minimum value in the array [3,7,2,11,5] is 2.
```
