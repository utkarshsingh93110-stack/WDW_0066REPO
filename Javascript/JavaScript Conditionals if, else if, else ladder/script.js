console.log("Hello I am conditional tutorial")

let age = 3;
let grace = 2;
age += grace;
console.log(age) 
console.log(age+grace)
console.log(age-grace)
console.log(age*grace)
console.log(age/grace)
console.log(age**grace)
console.log(age%grace)

if((age+grace)>18){
    console.log("You can drive")
}
else{
    console.log("you can't drive")
}

// To  check the given value
if(age==18){
    console.log("You can drive")
}
else{
    console.log("you can't drive")
}

// not equal to
if(age!=18){
    console.log("You can drive")
}
else{
    console.log("you can't drive")
}

// (a!=b) && (b!=a)

if(age!=18){
    console.log("you can drive")
}
else if(age ==0){
    console.log("are you kidding")
}
else{
    console.log("you cannot drive")
}


//Ternary operator
let a =12;
let b =10;
c = a>b?a-b:a+b
console.log(c)