// Intro of Arrays
let a=25;
let x=[a,"a","b",true,12,23,50,[a,"b",["c"],50,70,80],99,100,200];
console.log(x.length);

console.log(x);
x.pop();
x.push("999")
console.log(x);
x.shift();
x.unshift("hello user");
console.log(x);

console.log(x.includes("c"));
console.log(x.indexOf("c"));

console.log(x[7][2].includes("c"));
console.log(x[7][2].indexOf("c"));

console.log(x);

let z= x.slice(0,9);
console.log(z);

let b=x.flat(Infinity);
console.log(b);

console.log(b.includes("c"));
console.log(b.indexOf("c"));


let p= b.slice(0,9);
console.log(p);

let y=[1,2,3,4,5,6,7,8,"c"];
console.log(y);
console.log(y[0]);
console.log(y[8]);
console.log(y.includes("c"));
console.log(y.indexOf("c"));

console.log(b == z);

console.log(x.length);
console.log(b.length);
console.log(y.length);

y.pop();
console.log(y);

let yy=y;
yy.pop();
console.log(yy);

console.log(yy==y);

let aa=["hello world"];
console.log(aa);
let bb=["Bye world"];
console.log(bb);
let cc=[aa,bb];
console.log(cc);
let dd=cc.flat(Infinity);
console.log(dd);

let hw=["hello world"];
let bw=["Bye world"];
let cw=hw+" "+bw;
console.log(cw);
let dw=[hw+ " " +bw];
console.log(dw);

let ny=["a","b"];
console.log(ny);
ny.push(23,5);
console.log(ny);

