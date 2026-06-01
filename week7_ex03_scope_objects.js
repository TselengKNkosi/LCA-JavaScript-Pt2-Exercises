//Global variable
let globalCount = 0;

//Outputting Global Variable for comparison purposes 
console.log("--- Global Count ---");
console.log(`globalCount = ${globalCount}`);

//function demonstrating local scope; 
function greet() {
  let name = "Karabo";
  console.log(`Welcome, ${name}!`);
  
}
//Declaring greet() function
greet();

//function attempting to modify global and local scope variables
function modifyVariables() {
  //globally scoped variable
  globalCount = 100;
  console.log(`Variable globalCount now stores the value of ${globalCount}`);

  //locally scoped variable - may cause error thus I used a try block
  try {
    name = "Tseleng";
    console.log(`Attempt to change locally scoped variable name to: ${name}`);
    
  } catch (error) {
    console.log(`Failed to modify locally scoped variable "name"`);
    
  }
}

//Declaring modifyVariables function
modifyVariables();
//Outputting global count for comparison purposes
console.log("--- Modified globalCount ---");
console.log(`globalCount = ${globalCount}`);

//Constructor Function
function Student(first, last, age, grade) {
  this.firstName = first;
  this.lastName = last;
  this.age = age;
  this.grade = grade;
  
}

//Creating student instances
let student1 = new Student("Sharon", "Smith", 16, 10);
let student2 = new Student("Sizwe", "Gumede", 18, 12);
let student3 = new Student("Shelly", "Abrahams", 14, 8);
let student4 = new Student("Kenneth", "Nkosi", 15, 10);

//Printing Student Instances 
console.log("--- Students ---");
console.log(student1);
console.log(student2);
console.log(student3);
console.log(student4);

//Object Literal with nested properties 
let trainee = {
  initials: "T.K",
  surname: "Nkosi",
  address: {
    suburb: "Tableview",
    city: "Cape Town",
    zip: 7441,
  }
};

//Pulling a nested property
console.log("--- Nested Property ---");

console.log(`Trainee Suburb: ${trainee.address.suburb}`);
