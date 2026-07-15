// COMBINING Destructuring + SPREAD together

// Destructuring with Spread with ARrays

// Lets says you have am array of numbers, you want to Destructure the first as a variable, and the rest as the original array.

const numbers = [1, 2, 3, 4, 5, 6];
const [first, ...rest] = numbers;
console.log(first); // 1
console.log(rest); // [2, 3, 4, 5, 6]

// Destructuring and spread with Objects
const user = {
    name: "Wen Yao",
    age: 18,
    profession: "student",
};

const updateUser = {
    ...user,
    name: "Arthur",
};

console.log(updateUser);

// Combining Destructuring and Spread in Function Arguments

const newUser = {
    id: 1,
    name: "nicholas",
    age: 18,
    profession: "student",
};

const printUserInfo = ({ name, ...rest }) => {
    console.log(name);
    console.log(rest);
};

printUserInfo(newUser);
// Nicholas
// { id: 1, age: 18, profession: {student} }
