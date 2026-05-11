import assert from "node:assert";

function getTotalPrice(...costs){
    const kopeiki = costs.reduce(
        (sum, cost) =>
            Math.round(100 * cost) + sum, 0
        );
    return kopeiki / 100;
}

console.log(getTotalPrice(2.21, 0.72, 0.1010))
assert(getTotalPrice(0.21, 0.79) === 1)
assert(getTotalPrice(0.20, 10.33, 23.4, 100) === 133.93)

assert(getTotalPrice(100000000.21, 100000000.21, 100000000.22) === 300000000.64)
assert(getTotalPrice(10000000000000.01, 0.01) === 10000000000000.02)