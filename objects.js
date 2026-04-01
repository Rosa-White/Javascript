// Intro to Objects

let student={
    name:"Falak",
    Age:9514,
    Course:"Computer Science"
}
console.log("Name=", student.name);
console.log("Course=", student["Course"]);

let mobile={
    brand:"Nokia",
    price: 17000,
}
console.log(mobile);
mobile.color="Midnight Black"
console.log(mobile);

let book={
    title:"Percy Jackson",
    author:"Rick Riodarn",
    price:2000,
}
console.log(book);
book.price=1500;
console.log("price=", book.price);

let employee={
    id:240099500411,
    name:"Himanshu",
    salary:25000,
}
console.log(employee);
//to delete the salary in employee
delete employee.salary;
console.log(employee);

let user={
    name:"Tarnpreet",
    address: {
        city: "Chandigarh",
        pincode: 160009,
    }
}
console.log("city=", user.address.city);

let girl={
    name:"Anushika",
    year: 1,
    semester: 3,
    course: "CSE",
    roommates:["Vridhi","Siya","Srishti"],
    friends:["tarn","falak","vridhi"],
}
console.log("og=", girl);

girl.year=2;
Object.freeze(girl);
girl.semester=4;
delete girl.roommates;
girl.friends[2]="Tanvi";
console.log("updated=", girl);

let mathematics={
    add: function(a,b){
        console.log(a+b);
    },
    sub: function(a,b){
        console.log(a-b);
    },
    mul: function(a,b){
        console.log(a*b);
    },
    div: function(a,b){
        console.log(a/b);
    },
    mod: function(a,b){
        console.log(a%b);
    },
}
mathematics.mod(10,5);
mathematics.mul(2,7);
