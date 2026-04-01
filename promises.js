function func1(){
    return new Promise((res,rej) => {
      setTimeout(() => {
        const day1 = true;
        if (day1){
            res("class 1 is conducted")
        }
        else{
            rej("class 1 is not conducted")
        }
      }, 1300);
    })
}
function func2(){
    return new Promise((res,rej) => {
      setTimeout(() => {
        const day2 = true;
        if (day2){
            res("class 2 is conducted")
        }
        else{
            rej("class 2 is not conducted")
        }
      }, 1100);
    })
}
function func3(){
    return new Promise((res,rej) => {
      setTimeout(() => {
        const day3 = true;
        if (day3){
            res("class 3 is conducted")
        }
        else{
            rej("class 3 is not conducted")
        }
      }, 900);
    })
}
function func4(){
    return new Promise((res,rej) => {
      setTimeout(() => {
        const day4 = false;
        if (day4){
            res("class 4 is conducted")
        }
        else{
            rej("class 4 is not conducted")
        }
      }, 700);
    })
}
function func5(){
    return new Promise((res,rej) => {
      setTimeout(() => {
        const day5 = true;
        if (day5){
            res("class 5 is conducted")
        }
        else{
            rej("class 5 is not conducted")
        }
      }, 500);
    })
}

// Method chaining

// func1().then((value) => {console.log(value); return func2() })
//        .then((value) => {console.log(value); return func3() })
//        .then((value) => {console.log(value); return func4() })
//        .then((value) => {console.log(value); return func5() })
//        .then((value) => {console.log(value); console.log("project is made") })
//        .catch((err) => {console.log(err)})


// ASYNC AND AWAIT FUNCTIONS IS JS
// ASYNC => IT MAKES A FUNCTION RETURN A PROMISE OR ASYNCHRONOUS CODE
// AWAIT => IT MAKES A ASYNCHRONOUS FUNCTION WAIT FOR THE PROMISE TO EITHER RESOLVE OR REJECT

// async function allDays() {
//   const day1 = await func1();
//   console.log(day1);
//   const day2 = await func2();
//   console.log(day2);
//   const day3 = await func3();
//   console.log(day3);
//   const day4 = await func4();
//   console.log(day4);
//   const day5 = await func5();
//   console.log(day5);
//   console.log("Project is made")
// }

async function allDays() {
    try {
      const day1 = await func1();
      console.log(day1);
      const day2 = await func2();
      console.log(day2);
      const day3 = await func3();
      console.log(day3);
      const day4 = await func4();
      console.log(day4);
      const day5 = await func5();
      console.log(day5);
      console.log("Project is made")
    }
    catch (err) {
      console.log(err)
    }
}

// allDays();

// JSON
// json => javascript object notation
// it is commonly used to send and receive the data through the servers
// {}, [], [{}, {}, {}]

// const name=["anu"]

// fetch("https://fakestoreapi.com/products/1").then(value => value.json())
// .then((data) => console.log(data.description))

// fetch("https://dog.ceo/api/breeds/image/random").then(value => value.json())
// .then((data) => console.log(data))


// fetch("https://fakestoreapi.com/carts").then(value => value.json())
// .then((data) => console.log(data))


const names = ["aman", "raman", "vansh"]
const person = `{
    "name": "aman",
    "age": 22,
    "isStudent": true
}`

const people = `[
    {
    "name": "aman",
    "age": 22,
    "isStudent": true
},
{
    "name": "aman",
    "age": 22,
    "isStudent": true
},
{
    "name": "aman",
    "age": 22,
    "isStudent": true
},
{
    "name": "aman",
    "age": 22,
    "isStudent": true
}
]`

// string to json => JSON.parse()

const per = JSON.parse(person)
console.log(per);

const perman = JSON.stringify(per)
console.log(perman);

// console.log(names);
// console.log(people);
// console.log(person);

// json to string => string functions 
// JSON.stringify()