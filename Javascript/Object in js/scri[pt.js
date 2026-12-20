let object ={
    name:"Utkarsh singh",
    age:19,
    isStudent:true
}
object.salary="12000"
console.log(object)

// Nested object
let profile ={
    name:"Harry",
    role:"Production Management",
    Teams: {
 TeamA:"White",
 TeamB:"Blue"
    }
}
console.log(profile.Teams.TeamA)
profile.Teams.TeamA = "Red"
console.log(profile.Teams.TeamA)

//Object and function
let calculator ={
    add:((a,b)=>{
return a+b;
    }),
    substract(a,b){
        return a-b;
    }  
}
console.log(calculator.add(4,3))
console.log(calculator.substract(4,3))

//Looping through an object
let car ={
    brand:"Maruti",
    model:2016,
    year:2027
}
for (const key in car) {

    console.log(key+": "+car[key])
}


fetch("https://jsonplaceholder.typicode.com/users/1")
  .then(response => response.json()) // parse JSON string into JS object
  .then(data => console.log(data))
//   .catch(error => console.error("Error:", error));

// javascript object
// 1.Date

let CurrentDate = new Date()
CurrentDate.setDate(12)
CurrentDate.setTime(23)
CurrentDate.setFullYear(2029)
console.log(CurrentDate)
console.log(CurrentDate.toLocaleString())
console.log(CurrentDate.toLocaleString('en-us',{timeZone:'UTC'}))

// 2.Math

console.log(Math.random())
console.log(Math.ceil(3.2))
console.log(Math.floor(3.945))
console.log(Math.max(3,4,5,6,8))
console.log(Math.min(3,4,5,6,7))
console.log(Math.PI)
console.log(Math.E)

// 3.Number

console.log(Number("3"))
console.log(Number(true))
console.log(Number(false))
console.log(Number.MAX_VALUE)
console.log(Number.MAX_VALUE)
console.log(Number.MIN_VALUE)
console.log(1/0)
console.log(-1/0)
console.log(Math.PI.toFixed(2))

// 4.Boolean

var isTrue = Boolean(1);
console.log(isTrue); // Output: true
var isFalse = Boolean(0);
console.log(isFalse); // Output: false

var x = true;
var y = false;
console.log(x && y); // Output: false
console.log(x || y); // Output: true

console.log(!x); // Output: false
console.log(!y); // Output: true

var b = new Boolean(true);
console.log(b.valueOf()); // Output: true