//--- sum Function ---
function sum(x) {
  //Total counter to store sum 
  let finalSum = 0;

  //Integer Check - "x % 1 !== 0" ensures decimals do not count as numbers
  if (typeof x !== "number" || x % 1 !== 0) {
    return "The value passed is not a number";
  } else {
    let count = 0;
    while (count < x) {
      count++;
      finalSum += count;
    }
  } 
  return finalSum;
  
}

//Testing 'sum' Function
console.log("--- sum Function Testing ---");
console.log(sum(5)); //Expected Output = 15
console.log(sum(10)); //Expected Output = 55
console.log(sum(3)); //Expected Output = 6
console.log(sum(5.5)); //Expected Output = error
console.log(sum("9")); //Expected Output = error

//--- factorial Function ---
function factorial(num) {
  let totalFactorial = 1;
  if (typeof num !== "number" || num % 1 !== 0 || num < 0) {
    return "The value passed is not a number"
    
  } else {
    let count = 0;
    while (count < num) {
      count++;
      totalFactorial = count * totalFactorial;
      
    }
  }

  console.log(totalFactorial); //function "prints" the factoraial of the entered number
}

//Testing 'factorial' Function 
console.log("--- factorial Function Testing ---");
factorial(4); //Expected Output = 24
factorial(10); //Expected Output = 3 628 800
factorial(5); //Expected Output = 120

//--- funkyMath function ---
function funkyMath(a, b, c, d) {
 //Checking how many arguments were passed 
 const argumentCount = arguments.length;

 // 2 arguments logic
  if (argumentCount === 2) {
    //Subtract argument a from argument b
    return b - a;
  }

// 3 arguments logic
if (argumentCount === 3) {
  //Add argument a, b, and c together
  return a + b + c;
}

// 4 arguments logic
if (argumentCount === 4) {
  //Add a + b, Add c + d, Divide the sum of a+b by the sum of c+d
  let num1 = a + b;
  let num2 = c + d;
  return num1/num2;
}

}

//Testing 'funkyMath' function
console.log("--- funkyMath Function Testing ---");

console.log(funkyMath(3,5)); //Expected Output: 2
console.log(funkyMath(6,2,1)); //Expected Output: 9
console.log(funkyMath(10, 2, 3, 2)); //Expected Output: 2.4
console.log(funkyMath(6)); //Expected Output: Nothing - Invalid Argument Count 

//--- Loops and Arrays ---

//Creating 'numbers' array
const numbers = [1, 2, 33, 45, 6, 44];

//Empty "odd" numbers array
const oddNumbers = [];

//Loop separating odd numbers into separate arrays

//Decrementing starting at the end of the array for index purposes
for (let i = numbers.length -1; i >= 0; i--) {
  if (numbers[i] % 2 !== 0) {
    //Add odd numbers to a new array
    oddNumbers.push(numbers[i]);
    //Remove odd number from old array
    numbers.splice(i, 1);
  }
}

//Arranging numbers in ascending order
oddNumbers.sort((a, b) => a -b);

//New Array Outputs
console.log("--- Array Outputs ---");

console.log(`Sorted Odd Numbers Array: ${oddNumbers}`);
console.log(`New numbers Array (just even numbers): ${numbers}`);

//--- Object Creation ---
const me = {
  firstName : "Tseleng",
  lastName : "Nkosi",
  age : 23,
  favouriteColour : "Pink",
  dreamCar : "Cadillac Escalade"  
};
//Adding a new property and value pair to the object
me.favouriteFood = "Pasta";

//Deleting age property
delete me.age;

//Printing new object
console.log(me);