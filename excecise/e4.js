const book = {
    title: "The Hobbit",
    author: "J.R.R. Tolkien",
    characters: ["Bilbo", "Gandalf", "Thorin", "Smaug"],
    publication: {
        year: 1937,
        publisher: "George Allen & Unwin",
    },
};

// 01
const { title, author, characters } = book;
const {
    publication: { year, publisher },
} = book;

console.log(title);
console.log(author);
console.log(characters);

// 02
const obj1 = { a: 1, b: 2 };
const obj2 = { c: 3, d: 4 };

const obj3 = { ...obj1, ...obj2 };
const obj4 = { ...obj1 };

console.log(obj3);
console.log(obj4);

// 03
const data = {
    numbers1: [1, 2, 3, 4],
    numbers2: [5, 6, 7, 8],
};
const { numbers1: array1, numbers2: array2 };

console.log(array1);
console.log(array2);

const array3 = [...array1, ...array2];
console.log(array3);
