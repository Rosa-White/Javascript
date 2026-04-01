const employees = [
  {
    id: 1,
    name: "Rahul",
    department: "IT",
    salary: 50000,
    experience: 2
  },
  {
    id: 2,
    name: "Priya",
    department: "HR",
    salary: 45000,
    experience: 3
  },
  {
    id: 3,
    name: "Aman",
    department: "IT",
    salary: 70000,
    experience: 5
  },
  {
    id: 4,
    name: "Neha",
    department: "Finance",
    salary: 60000,
    experience: 4
  },
  {
    id: 5,
    name: "Karan",
    department: "IT",
    salary: 40000,
    experience: 1
  },
  {
    id: 6,
    name: "Simran",
    department: "HR",
    salary: 55000,
    experience: 6
  }
];

// 1. Filter employees from IT department
// 2. Filter employees with salary greater than 50000
// 3. Filter employees with experience more than 3 years
// 4. Filter HR employees with salary above 50000

const it= employees.filter(function(elements){
    return elements.department === "IT"
})
console.log(it);

const sa= employees.filter(function(elements){
    return elements.salary >50000
})
console.log(sa);

const exp= employees.filter(function(elements){
    return elements.experience > 3 
})
console.log(exp);

const hrsa= employees.filter(function(elements){
    return (elements.department === "HR" && elements.salary >50000)
})
console.log(hrsa);