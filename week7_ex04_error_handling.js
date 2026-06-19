//function that validates user input
function validateUsername(username) {
  const usernameRegex = /^[a-zA-Z0-9_]{4,16}$/; //Alphanumeric, underscores, and 4 to 16 characters
  return usernameRegex.test(username);
}

//function that demonstrates multiple error types
function demonstrateErrors(errorType) {
  try {
    //Reference Error - when a variable or function is undefined
    if (errorType === "reference") {
      console.log(nothing);
    } else if (errorType === "type") {
      //TypeError - when an operation/function is performed on a value that is of the wrong data type 
      const score = 100;
      score.toUpperCase(); //toUpperCase() is a string method
    } else if (errorType === "range") {
      //RangeError - occurs when a numeric value/parameter falls outside its allowable range
      const invalidArray = new Array(-3); //Array cannot be a negative length long 
    } else {
      throw new Error("Custom Error: Error type not selected.");
    }
  } catch (error) {
    if (error instanceof ReferenceError) {
      console.error(`ReferenceError Caught: ${error.message}`);
    } else if (error instanceof TypeError) {
      console.error(`TypeError Caught: ${error.message}`);
    } else if (error instanceof RangeError) {
      console.error(`RangeError: ${error.message}`);
    } else {
      console.error(`General Error Caught: ${error.message}`);
    }
  } finally {
    console.log(`Error demonstration complete for error type: "${errorType}"`);
  }
}

/** Helper functions for string manipulation */

const stringHelpers = {
  //function that capitalises the first letter of the string
  capitalise: function(str) {
    if (typeof str !== "string" || str.length === 0) return "";
    return str.charAt(0).toUpperCase() + str.slice(1);
   },

   //function that reverses the character order of a string 
   reverse: function(str) {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
   }
};

/** Helper Functions for array operations */
const arrayHelpers = {
  //removeDuplicates - filters out duplicate values from an array
  removeDuplicates: function(arr) {
    if (!Array.isArray(arr)) return [];
    return [...new Set(arr)];
  },

  //calculateAverage - calculates the average of the numeric values in the array 
  calculateAverage: function(arr) {
    if (!Array.isArray(arr) || arr.length === 0) return 0;

    const sum = arr.reduce((accumulator, currentValue) => {
      return accumulator + currentValue;
    }, 0);
    return sum/arr.length;
  }
};
