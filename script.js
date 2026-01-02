/*console.log("Hello World")
alert("Good morning")
document.write("Welcome to Javascript")*/

const pi=3.14
console.log(typeof(pi))
console.log(pi)

var myName 
myName="Jayce"

let profession = "Trainer"
profession = "FSD Trainer"
console.log(profession)

var myName = "Annie"
console.log(myName)

console.log(100/4)
console.log(10%5) //modulus ..gives remainder
console.log(2**5)

let a = 2
a+=3  //a=a+3
console.log(a)
let b= 10
b*=5
console.log(b)

let flag1=true
let flag2 = false

//Logical operators
console.log(flag1 || flag2)  //OR
console.log(flag1 && flag2) //AND
console.log(!flag1)   //NOT

//Comparison operators
console.log(flag1 == flag2)
let c = 10
let d= "10"
console.log(c == d) // value comparison
console.log(c === d)  //value and type comparison

console.log(c >d)
console.log((flag1 != flag2) || (2==3))

let x = 10
let y=20
if(x >y){
    console.log(`${x} is greater than ${y}`)
}
else if(x <y){
    console.log(`${x} is less than ${y}`)
}
else{
    console.log(`${x} is equal to ${y}`)
}

let time = new Date().getHours()

//for loop


//Objects
let student = {
    name:"Hari",
    age:22,
    hobby:"Singing"
}
console.log(student)
console.log(student.name)

//arrays
let seasons = ['winter','summer','rainy','autumn']
console.log(seasons)
console.log(seasons.length)
console.log(seasons[1])

for(let i =0;i<seasons.length;i++){
    console.log(seasons[i])
}

//functions
function SumofEvenNumbers(n){
    let sum = 0
for(let i=0;i<=n;i++){
    if(i%2 ==0){
        sum+=i
    }
}
// console.log(sum)
return sum
}

let  n =50
const output = SumofEvenNumbers(n)
console.log(output)

//an array of objects
const employees = [
    {name:"Jake",age:28},
    {name:"Ali",age:25},
    {name:"Helen",age:23}
]

//forEach

const display=(val)=>{
    console.log(val.name)
}
employees.forEach(display)

let numbers = [10,20,30,40,50]

//arrow functions
// function add(a,b){
//     return a+b
// }
const add=(a,b)=> a+b
console.log(add(5,10))

const o = document.querySelector("#output")
o.textContent = "Hello RIT"

function displayDate(){
    document.getElementById("demo").innerHTML = Date()
}