//defination of the function EmployeeInfo
function EmployeeInfo(name,salary)
{
    console.log("welcome " + name+ "Your monthly Salary is "+ salary) 
}
console.log ("this is my first program")
var EmpName="john"
var EmpSalary= 50000
//calling of the employeeInfo
EmployeeInfo(EmpName,EmpSalary)
// Add this for  second  exercise

const EmpSkills = (skills,Name,LabGrp) => {
 console.log("Student ID"+ Name+ "Expert in "+ skills) 
 console.log("lab Group Name",LabGrp)
} 
EmpSkills ("java","Replace this with your Student ID","Replace with your Lab Grp")

const student= require('./studentInfo')
const person = require('./Person') 
// because getName is the function so we use () 
console.log("Student Name:" +student.getName())  
console.log(student.Location())  
console.log(student.dob)  
// because dob is a variable so we do nt use () 
console.log(student.Studentgrade()) 
console.log("grade is "+student.Studentgrade(55) ) 
// creating new Person 