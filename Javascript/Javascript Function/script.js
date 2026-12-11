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

