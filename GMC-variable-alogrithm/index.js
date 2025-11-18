// Problem 1
const set1 = [3, 1, 7, 9];
const set2 = [2, 4, 1, 9, 3];

let sum = 0;

for (let i = 0; i < set1.length; i++) {
    if (!set2.includes(set1[i])) {
        sum += set1[i];
    }
}


for (let j = 0; j < set2.length; j++) {
    if (!set1.includes(set2[j])) {
        sum += set2[j];
    }
}

console.log("Sum of distinct elements:", sum);

//problem 2

// Problem 2

// PROCEDURE version
function dot_product(v1, v2, psObj) {
  psObj.ps = 0;
  for (let i = 0; i < v1.length; i++) {
    psObj.ps += v1[i] * v2[i];
  }
}


const vectorPairs = [
  { v1: [1, 2, 3], v2: [-3, 0, 1] },
  { v1: [1, 0], v2: [0, 1] },
  { v1: [1, 2], v2: [2, -1] }
];


console.log(" Using PROCEDURE ");
for (let k = 0; k < vectorPairs.length; k++) {
  const v1 = vectorPairs[k].v1;
  const v2 = vectorPairs[k].v2;
  const psObj = { ps: 0 };

  dot_product(v1, v2, psObj);

  if (psObj.ps === 0) {
    console.log("Vectors [" + v1.join(", ") + "] and [" + v2.join(", ") + "] are orthogonal");
  } else {
    console.log("Vectors [" + v1.join(", ") + "] and [" + v2.join(", ") + "] are NOT orthogonal");
  }
}

// FUNCTION version
function dot_product_function(v1, v2) {
  let ps = 0;
  for (let i = 0; i < v1.length; i++) {
    ps += v1[i] * v2[i];
  }
  return ps;
}

console.log("\n Using FUNCTION ");
for (let k = 0; k < vectorPairs.length; k++) {
  const v1 = vectorPairs[k].v1;
  const v2 = vectorPairs[k].v2;

  const ps = dot_product_function(v1, v2);

  if (ps === 0) {
    console.log("Vectors [" + v1.join(", ") + "] and [" + v2.join(", ") + "] are orthogonal");
  } else {
    console.log("Vectors [" + v1.join(", ") + "] and [" + v2.join(", ") + "] are NOT orthogonal");
  }
}