console.log("Say hi to loops in javascript")

let a =1
// console.log(a+1)
// console.log(a+2)
// console.log(a+3)

for (let i = 0; i <= 100; i++) {
    console.log(i)
}

let obj ={
    name:"suresh goyal",
    salary:"10lkh",
    Role:"CEO"
}
console.log(typeof obj)
for (const key in obj) {
    const element = obj[key];    
    console.log(key,element)  
}

for (const element of "utkarsh") {
    console.log(element)
}

let i =0
while(i<=10){
    console.log(i)
    i++

}

do {
    // code here
} while (condition);