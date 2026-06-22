/** Multiline String using Template Literals */
const traineeInfo = `Name: Caroline
Surname: Rose
Province: Western Cape
Class: Off-Site`;

//Viewing multiline string for debugging purposes
console.log(traineeInfo);

/** Function that makes use of template literals for HTML generation */
const traineeHtml =(name, surname) => {
  return `<h1>Welcome ${name} ${surname}</h1>
  <div class="name-banner" style="background-color: #FFFDD0; border: 2px solid maroon; padding: 15px; display: flex; justify-content: center;">
  <h3 style="color: maroon;">${name} ${surname}</h3>
  <p style="color: maroon">Software Developer</p>
  </div>`;
};

//Calling traineeHtml function
document.querySelector('.name-banner').innerHTML = traineeHtml("Caroline", "Rose");

/** Converting Regular Functions to Arrow Functions - 2 Functions:
* 1. function calculateVAT(price) {
  return price * 0.15;
}
* 2. function formatFullName(firstName, lastName) {
  return `${lastName}, ${firstName}`;
}*/

//1. calculateVAT function to arrow function 
const calculateVAT = price => price * 0.15;

//2. formatFullName function to arrow function
const formatFullName = (firstName, lastName) => `${lastName}, ${firstName}`;

/** Arrow functions with Array Methods */

//Marks array for manipulation
const marks = [45, 72, 85, 30, 90, 65];

//function that extracts passing grades - 50+ - from the array
const passingMarks = marks.filter(mark => mark >= 50);

//function that formats each number in the array into a string with a percentage marker at the end (%)
const formatMarks = marks.map(mark => `${mark}%`);

//Output to check new passingMarks Array
console.log("Passing Marks:", passingMarks);
console.log("Formatted Marks:", formatMarks);
