import assert from "node:assert";

function getFact(n){
    if (!Number.isInteger(n) || n < 0)
        return NaN
    if (n === 0) return 1;
    return n * getFact(n-1);
}

assert(getFact(0) === 1)
assert(getFact(1) === 1)
assert(getFact(4) === 24)
assert(getFact(6) === 720)
console.log(getFact(6))