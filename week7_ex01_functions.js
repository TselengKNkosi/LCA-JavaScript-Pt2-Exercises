//multiply function 
function multiply(a, b, c) {
  console.log(a * b * c);
   
}

multiply(2, 3, 6); //Testing function - Output = 36

//convertToSeconds function
function convertToSeconds(x) {
  return x * 60;

}

//farenheitToCelsius function
function farenheitToCelsius(t) {
  return (t - 32) * 5/9;

}

//Testing farenheitToCelsius Function
console.log("--- Testing farenheitToCelsius Function ---");

console.log(farenheitToCelsius(200)); //Output should be 93.333333..

//reverseString function 
function reverseString(str) {
  if (typeof str !== "string") {
    throw new TypeError("Argument must be a string"); //ensures that the parameter taken is a string and throw new TypeError stops execution should the parameter not be a string.
    
  } else {
    return str.split("").reverse().join("");
    //split("") — splits string into an array of characters
    //reverse() — reverses the order of elements in the array
    //join("") — joins elements of the array into a string
    
  }
}

//Testing function - Output = pots
console.log("--- Testing reverseString Function ---");

console.log(reverseString("stop")); 

//countVowels function
function countVowels(str) {
  if (typeof str !== "string") {
    throw new TypeError("Argument must be a string");
  } else {
    const vowels = "aeiouAEIOU"; //ensures all vowels are counted regardless of case 
  let vowelCount = 0;
  for (let char of str) {
    if (vowels.includes(char)) {
      vowelCount++;
      
    } 
  }

  return vowelCount;
  } 
}

//Testing Function — Expected Output = 8
console.log("--- Testing countVowels Function ---");

console.log(countVowels("Life Choices Academy")); 

//isPrime function
function isPrime(num) {
  if (num <= 1) {
    return false;
  } //numbers less than or equal to 1 cannot be prime numbers

  for (let i = 2; i < num; i++) {
    if (num % i == 0) {
      return false;
    }
  }
  return true;
}

//Testing isPrime Function
console.log("--- Testing isPrime Function ---");

console.log(isPrime(2));
console.log(isPrime(7));
console.log(isPrime(14));
console.log(isPrime(49));

