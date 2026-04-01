// Non-Primitive Data types in js
let hi = "Hello"  // global scope
// Functions
 hello()
// function is a block of code that is used to perform a specific task and you can also reuse it as many times as you want.

// function name)() {}

  function hello() {
    let a = 10   // local scope
    console.log("hello everyone");
    console.log(a, hi);

  }

  function b() {
    let ba = 67;   // local scope
    console.log(hi);
  }

  b()
//   console.log(a);
  

 function bdaySong(name, age) {
    console.log(`Happy bday to ${name}!`);
    console.log("Happy bday to You!");
    console.log(`You are now ${age} years old!`);
 }
 bdaySong(21,"Aman");
 bdaySong("Anya", 20);
 bdaySong("Hello", 19);

function add(x,y) {
    return x + y
}
const result = add(10,20)
 console.log(result);
 console.log(add(67,67));

 function isEven(num) {
    if(num % 2 == 0){
        console.log("Even number");
    } else {
        console.log("Odd number");
    }
 }
 
 isEven(88)
 
  function multiply(a,b,c) {
    console.log("Is it printing......");
    return a * b * c;
    
  }
  const multiplyResult =  multiply(5,3,8)
  console.log(multiplyResult);
  

  // Hoisting 
// console.log(a);
//   let a = 90;
  
  
// array , []
// ARRAY IN JS, [] is used to store multiple values in a single variable.
let x = 10

let a = [1, 2, 3, 4, 5, "Hello", true, false, x]

a.push("World") // To add an element to the end of the array, we can use the push() method.
console.log(a);


let fruits = ["Apple", "Banana", "Mango", "Orange"];


// To add an element to the end of the array, we can use the push() method.
fruits.push("Kiwi")
console.log(fruits);

// To remove the last element from the array, we can use the pop() method.
fruits.pop()
console.log(fruits);

// To add an element to the starting of the array, we can use the unshift() method.

fruits.unshift("Strawberry")
console.log(fruits);

// To remove the first element from the array, we can use the shift() method.
fruits.shift()
console.log(fruits);

let colors = ["Red", "Green", "Blue", "Yellow"];

console.log(colors.length);
// To access an element in the array, we can use its index. The index starts from 0.
console.log(colors[0]);

// To change an element in the array, we can use its index.

colors[0] = "Pink"
console.log(colors);

// to know the index of an element in the array, we can use the indexOf() method.

console.log(colors.indexOf("Blue"));
    
// to check the data in an array, we can use the includes() method.

console.log(colors.includes("Green"));

let numbers = [1, 2, 3, 4, 5];

// let num2 = [...numbers] // used to copy array
let num2= numbers;
num2.pop();

console.log([]== []); //false,cuz both the empty arrays have unique address and in non primitive type: it checks address, not value as it does in primitive type
console.log(num2 == numbers); // true, because both num2 and numbers are referencing the same array in memory.
// console.log(numbers);
// console.log(num2)

let aa = 10

let bb = 10
console.log(aa == bb);


// In JavaScript, arrays are reference types, which means that when you assign an array to a new variable, both variables point to the same array in memory. Therefore, any changes made to the array through one variable will affect the other variable as well.


// To divide the array into smaller arrays, we can use the slice() method.

let arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]

let slicedArr = arr.slice(0, 8)

// The slice() method takes two arguments: the starting index and the ending index (exclusive). In this case, we are slicing the array from index 0 to index 8, which will give us the first 8 elements of the array.
console.log(slicedArr);


let nestedArr = [1,2,3,[4,5,6,[7,8,[9],23],10],11]   
console.log(nestedArr);
console.log(nestedArr[3][3][2][0]);

// To flatten a nested array, we can use the flat() method.
     
let mergedArr =    nestedArr.flat(Infinity) // The flat() method takes an optional argument that specifies the depth level to flatten. By passing Infinity, we can flatten the array to any depth.

console.log(mergedArr);
console.log(mergedArr[8]);


// objects, {}

const duster = {
   color: "Yellow",
   material: "Wood",
   price: 30,
}

const laptop = {
   brand: "Dell",
   model: "XPS 13",
   color: "Black",
   price: 1000
}

const person = {
   "full name": "John",
   age: 23,
   isEmployed: false,
   course: "BCA"
}

console.log(person["full name"]);

// there are two ways to access the properties of an object

// 1. Dot notation
console.log(person.course);
// 2. Bracket notation

console.log(person["full name"]);


[{}, {}, {}] // array of objects

const students = [
   {
      name: "Alice",
      age: 20,
      grade: "A"
   },
   {
      name: "Bob",
      age: 22,
      grade: "B"
   },
   {
      name: "Charlie",
      age: 21,
      grade: "A"
   }
]

console.log(students[2].name);


const employee = {
   name: "David",
   age: 30,
   department: "HR",
   salary: 50000,
   skills: ["Communication", "Teamwork", "Problem-solving", "Leadership"],
   address: {
      street: "123 Main St",
      city: "New York",
      state: "NY",
      hello: {
         hi: "hello",
      },
      zip: "10001"
   }
}
console.log(employee.skills.indexOf("Teamwork"));
console.log(employee["address"].city);

function sum(a, b) {
   console.log(a + b);
}

sum(5, 10);

const calculator = {
   add: function (x,y) {
      console.log(x + y);
   },
   subtract: function (x,y) {
      console.log(x - y);
   },
   multiply: function (x,y) {
      console.log(x *  y);
   },
   divide: function (x,y) {
      console.log(x / y);
   },
}
calculator.multiply(34, 43);

const spogeBob = {
   name: "SpongeBob SquarePants",
   occupation: "Fry Cook",
   location: "Bikini Bottom",
   friends: ["Patrick Star", "Sandy Cheeks", "Squidward Tentacles"],
   hobbies: ["Jellyfishing", "Blowing Bubbles", "Cooking Krabby Patties"],
   catchphrase: "I'm ready!",
}

const frozenSpogeBob = Object.freeze(spogeBob); // This will prevent any modifications to the spogeBob object


spogeBob.name = "Patrick Star";
console.log(spogeBob.name);

spogeBob.hobbies.push("Playing with Gary");
console.log(spogeBob.hobbies);


console.log(frozenSpogeBob);