// Write a program for factorial using reduce and for looops in javascript

// let arr = [1,2,3,4,5]
// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     console.log(arr.reduce((a,b)=>{
//     return a*b
//     }))
    
// }

let a =5;
function factorial(number){
    let arr = Array.from(Array(number+1).keys())
    console.log(arr.slice(1))
    let c = arr.slice(1).reduce((a,b)=>{
       return a*b
    })
    console.log(c)
}
factorial(a)


// let z= 5;
// let x= 1;
// function fact(num) {
//     for(let i =1;i<=num;i++){
// x*=i;
//     }
//     return x
// }
// console.log(fact(z))
