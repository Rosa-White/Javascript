let person={
    name: "Anushi",
    age: 17,
};
console.log(person.age);
person.city = "chandigarh";
console.log(person);
Object.freeze(person);
delete person.city;
console.log(person);


let fruits=["apple","mango","banana","strawberry","cherry"];
console.log(fruits[2]);
fruits.push("kiwi");
console.log(fruits);
fruits.pop();
fruits.shift();
console.log(fruits);
console.log(fruits.length);

let a="hello";
console.log(a, typeof a);
let b=123;
console.log(b, typeof b);
let c=true;
console.log(c, typeof c);
let d=null;
console.log(d, typeof d);
let e;
console.log(e, typeof e);
let f=[];
console.log(f, typeof f);
let g={};
console.log(g, typeof g);

console.log(a, typeof a);
let h = Number(a);
console.log(h, typeof h);

console.log(b, typeof b);
let i= String(b);
console.log(i, typeof i);

console.log(c, typeof c);
let j= String(c);
console.log(j, typeof j);

function user(age){
    if (age>18)
    {
        console.log("Eligible");
    }
    else{
        console.log("Not Eligible");
    }
}

user(15);

function num(n){
    mod= n%2
    if(mod==0){
        console.log(`${n} is even`);
    }
    else{
        console.log(`${n} is odd`)
    }
}

num(5);

function cbrt(c){
    console.log(Math.cbrt(c));
}
cbrt(8);

let ran = Math.random() * 6 +1;
console.log(Math.trunc(ran));

let cc=70897879.6768656;
console.log(Math.trunc(cc));
console.log(Math.pow(cc));
console.log(Math.round(cc));
console.log(Math.ceil(cc));
console.log(Math.floor(cc));
console.log(Math.cbrt(cc));
console.log(Math.sqrt(cc));
console.log(Math.abs(10000-20000));
console.log(Math.sign(-1000-(-100)));

function min(nn,yy){
    if(nn>yy){
        console.log(`${nn} is greater`);
    }
    else{
        console.log(`${yy} is greater`)
    }
}

min(22,100);