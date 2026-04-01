// augmmented operators eg:- a+=5

// arithmetic operators
let a=5;
a=a+5; // can also be written as a+=5
console.log("a=",a);

let b=7;
b-=7;
console.log("b=",b);

let c=5;
c*=8;
console.log("c=",c);

let d=9;
d/=3;
console.log("d=",d);

let e=10;
e%=5
console.log("e=",e);

// "**" allows to do cube/square/etc. of 2 
let f=2;
f**=3; 
console.log("f=",f);

// Increment/Decrement
let g=1;
console.log("g=",g);
g++;
console.log("g=",g);


let h=10;
console.log("h=",h);
h--;
console.log("h=",h);

// if else conditions
let x=5;
let y=10;
if (x>y){
    console.log("x is greater");
}
else{
    console.log("y is greater");
}

// logical operators:- AND(&&), OR(||),NOT(!)
let edu=10;
let certificate=true;
if(edu>=10 && certificate){                    // AND statement
    console.log("you are eligible");
}
else{
    console.log("you are not eligible");
}

if(edu>=10 || certificate){                  // OR statement
    console.log("you are eligible");
}
else{
    console.log("you are not eligible");
}

let charged=true;                   
if(!charged){                          // Not statement
    console.log("pls charge");
}
else{
    console.log("already charged")
}

console.log("bye"&&"hi"); //both are ture so by default hi is printed
console.log("bye"||"hi"); // bye is printed
console.log(0||"hi"); // here 0 is false, hence hi is printed

// "=" assignment operator (assigns the value)
// "==" equality operator (checks only value)
// "===" strict equality operator (checks value as well as data type)
console.log(i=5);
console.log(5=="5");
console.log(5==="5");

let p=5;
console.log(p)
if(p=="5"){
    console.log(true);
}
else{
    console.log(false);
}
if(p==="5"){
    console.log(true);
}
else{
    console.log(false);
}

// self practice

let aa=[1,2,3,4,5];
let ii;
for(ii=0;ii<5;ii++){
    console.log(aa[ii]);
}