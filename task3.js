import assert from "node:assert";

function getNFunctionsWithLet(n){
    let result = [];
    for (let i = 1; i <= n ; i++){
        result.push(() => i);
    }
    return result;
}

const resultLet = getNFunctionsWithLet(4);
console.log(resultLet[0]())
assert(resultLet[0]() === 1)
assert(resultLet[2]() === 3)


function getFunction(n){
    return function () { return n }
}

function getNFunctionsWithVar(n){
    var result = [];
    for (var i = 1; i <= n ; i++){
        result.push(
            getFunction(i)
        );
    }
    return result;
}

const resultVar = getNFunctionsWithVar(4);
console.log(resultVar[0]())
assert(resultVar[0]() === 1)
assert(resultVar[2]() === 3)