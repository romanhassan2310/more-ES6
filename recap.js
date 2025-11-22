// var not use & var let const 
const tax = 50000;
let eta = 5;
eta = 7;

const student = {name: 'Roman', marks: 50};
const friends = ['Simanto', 'Shanto', 'Shisir']

// default parameter
function add (num1, num2 =0){

}

// template string 
const dynamicText = `My tax : ${tax}, and marks: ${student.marks*1.2}
has friend: ${friends[1]}`
const displayShow = dynamicText;
console.log(displayShow)

const innerHTML =`
<div>
    <h1> Hello: ${friends.length} </h1>
</div?
`
console.log(innerHTML)

// arrow function 
const add2 = (num1, num2 = 0) => num1 + num2;
const tenTimes = x => x * 10;

// spread operator 
const newFriends = [...friends, 'Simu', 'Rajon'];

// destructuring .
const {marks:totalMarks , age=0} = student
console.log(totalMarks, age)