let obj = {
    "+": "-",
    "/": "*",
    "*": "+",
    "-": "/"
}
let a = (prompt("Enter your first number"))
let b = (prompt("Enter your second number"))
let c = (prompt("Enter your operation"))


let z = Math.random()
console.log(z)

if (z < 0.1) {
    c = obj[c]
 console.log(`This is calculation $(a) $(c) $(b)`)
       alert(`${a} ${c} ${b} = ${eval(`${a} ${c} ${b}`)}`)
}
else {
 console.log(`This is calculation $(a) $(c) $(b)`)
       alert(`${a} ${c} ${b} = ${eval(`${a} ${c} ${b}`)}`)
}
