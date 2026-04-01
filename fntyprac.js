// function h5(callback){
//     setTimeout(() => {
//         console.log("5");
//         callback();
//     }, 3000);
// }

// function h4(callback){
//     setTimeout(() => {
//         console.log("4");
//         callback();
//     }, 2500);
// }

// function h3(callback){
//     setTimeout(() => {
//         console.log("3");
//         callback();
//     }, 2000);
// }

// function h2(callback){
//     setTimeout(() => {
//         console.log("2");
//         callback();
//     }, 1500);
// }

// function h1(callback){
//     setTimeout(() => {
//         console.log("1");
//         callback();
//     }, 1000);
// }

// function h0(callback){
//     setTimeout(() => {
//         console.log("0");
//         callback();
//     }, 500);
// }

// h5(()=>{
//     h4(() => {
//         h3(()=>{
//             h2(()=>{
//                 h1(()=>{
//                     h0(()=>{
//                         console.log("Time is up!!");
//                     })
//                 })
//             })
//         })
//     })
// })

const arr=[1,2,3,4,5,6,7,8,9,10]

const func1=(element,callback)=>{
    setTimeout(() => {
        console.log(element**2);
    callback();
    }, 500);
}
const func2=(element,callback)=>{
    setTimeout(() => {
        console.log(element+2);
    callback();
    }, 600);
}
const func3=(element,callback)=>{
    setTimeout(() => {
        console.log(element*0);
    callback();
    }, 700);
}


// console.log("Start");

// setTimeout(() => {
//   console.log("it will take time");
// }, 2000);

// console.log("End");