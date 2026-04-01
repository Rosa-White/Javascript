// //function declaration

// function hello() {
//     console.log("Hello");
// }

// hello()

// // functions expresssions

// const hello2 = function() {
//     console.log("Hello 2");
// }
// hello2()

// // Arrow functions

// const hello3 = (age) => {  // parameters
//     console.log("hello " + age);
// }

// hello3(hello2)  // argument

// hello2()  // function  calling
// hello2 // function pass



// call back is used to pass one function in another function as an argument

// function func1() {
    
// }

    
// synchronous code
// console.log("Task 1");
// console.log("Task 2");

// setTimeout(() => {
//     console.log("Task 3");
// }, 2000);                        // asynchronous codes

/// asynchronous:- it is used to establish a connection, reading a file, fetching or posting data on the server, third party dependence.
//types:->
// callbacks in js
// Promises in js
// Async and await
// axios
// http request
// fetch()

// console.log("Task 4");


function func1(callback) {
    setTimeout(() => {
   console.log("Task 1 is completed");
    callback()
    }, 2500)
}

function func2(callback) {
    setTimeout(() => {
   console.log("Task 2 is completed");
    callback()
    }, 1500)
}

function func3(callback) {
    setTimeout(() => {
   console.log("Task 3 is completed");
    callback()
    }, 1000)
}

function func4(callback) {
    setTimeout(() => {
   console.log("Task 4 is completed");
    callback()
    }, 500)
}


func1(function () {
    func2(() => {
        func3(() => {
            func4(() => {
                console.log("All tasks are completed");
            })
        })
    })
})


// callback hell