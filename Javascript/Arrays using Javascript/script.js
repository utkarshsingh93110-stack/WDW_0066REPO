let arr =[1,2,3,4,5]
console.log(arr , typeof arr)

// Arrays are mutable
arr[2]=9
console.log(arr)

console.log(arr.length)
console.log(arr.push("world"))
console.log(arr)
console.log(arr.pop())
console.log(arr)
console.log(arr.shift())
console.log(arr)
console.log(arr.unshift(67))
console.log(arr)
console.log(arr.slice(1,3))
console.log(arr.splice(1,2,98,90))
console.log(arr)
console.log(arr.toString())
console.log(arr.join("-"))
console.log(delete[2])
console.log(arr)

// Concat the arrays

let a1 =["Hello"," world"]
let a2 =[" How Are You "]
let a3 =["Utkarsh ","This side"]
console.log(a1.concat(a2,a3).toString())

console.log(arr.sort())
console.log(arr.reverse())