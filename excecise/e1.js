// 01
const numbers = [1, 2, 3, 4, 5];

const squaredNumbers = numbers.map((num) => num ** 2);

console.log(squaredNumbers);

// 02
const greaterThan2 = numbers.filter((num) => num > 2);

console.log(greaterThan2);

// 03
numbers.forEach((num) => {
    console.log(num);
});

// 04
numbers.push(6);

const firstDivisibleBy3 = numbers.find((num) => num % 3 === 0);

console.log(firstDivisibleBy3);

// 05
numbers.pop();
const chainFilterAndMap = numbers.filter((num) => num > 2).map((num) => num ** 2);

console.log(numbers);
console.log(chainFilterAndMap);

