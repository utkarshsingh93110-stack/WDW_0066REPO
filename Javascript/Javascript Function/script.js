function name(params) {
  console.log("Hey "+params + " you are nice")
  console.log("Hey "+params + " you are good")
  console.log("Hey "+params + " your tshirt is nice")
  console.log("Hey "+params + " your course is good too")
}
name("Utkarsh")

function sum(a,b,z=2){
   c=a+b+z
  return c
}

let y =sum(3,5)
console.log(y)

//ARROW FUNCTION
const func1 =(op)=>{
  console.log("I am an arrow function", op)
}

func1(90)
func1(89)
func1(12)

const variablename = function(){

}

function outer(params) {
  console.log("I am outer function")
  function inner(params) {
    console.log("I am inner function")
  }
  inner()
}
outer()

//  normal function carry its own this
// {

const user ={
  name:"Utkarsh",
greet : function(){
  console.log(this.name)
}
}
user.greet()

const student = {
    name: "Rahul",

    show: function() {
        console.log(this.name);
    }
}
student.show();

// }
// arrow function does not own this

const student1 = {
    name: "Rahul",

    show: () => {
        console.log(this.name);
    }
};

student1.show();


// function example


function Calculatebill(amount,taxrate){
  function addtax(value){
    return value + (value*taxrate)
  }
  return addtax(amount)
}
console.log(Calculatebill(100,0.05))

