let arr=[1,2,3,4,5]
// console.log(arr.length)
// for (let i = 0; i < arr.length; i++) {
//     const element = arr[i];
//     console.log(element)
// }

arr.forEach((value,index,array)=>{
console.log(value,index,array)
})

for (const element of arr) {
    console.log(element)
}

let obj={
    "a":1,
    "b":2,
    "c":3
}
for (const key in obj) {
    if (!Object.hasOwn(obj, key)) continue;
    
    const element = obj[key];
    console.log(key,element)
    
}