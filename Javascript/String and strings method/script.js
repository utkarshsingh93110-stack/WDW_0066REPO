let name = 'Utkarsh singh'
let greeting = " Good Morning"
let message = `Welcome ${name}!`
console.log(name,greeting,message)

// String Methods

// 1.Length
console.log(greeting.length)

// 2.concat
console.log(name.concat(greeting))
console.log(name+greeting)

// 3.indexof
console.log(greeting.indexOf("G"))

// 4.slice
console.log(name.slice(8))
console.log(name.slice(0,8))

// 5.Repalce
console.log(name.replace("singh","kumar"))
let fruit =" apple,banana,apple"
console.log(fruit.replace("apple","orange"))
console.log(fruit.replace(/apple/g,"orange"))

// 6.toUpperCase & toLowerCase
console.log(name.toUpperCase())
console.log(name.toLowerCase())

// 7.Trim
let x ="          Bye!          "
console.log(x.trim())

// 8.split
let y ="alpha , beta , gama"
console.log(y.split(" ,"))