import assert from "node:assert";

function capitalize(str){
    if (typeof str !== 'string')
        return undefined
    if (str === "")
        return str;
    return str.charAt(0).toUpperCase() + str.slice(1)
}

assert(capitalize(2) === undefined)
assert(capitalize("") === "")
assert(capitalize("f") === "F")
assert(capitalize("foo") === "Foo")
assert(capitalize("Bar") === "Bar")
assert(capitalize("hello World!") === "Hello World!")
console.log(capitalize("hello World!"))
console.log(capitalize("а"))