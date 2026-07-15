// Destruturing Objects

// You can destrucuture objects into smaller parts (indivvidual variables)
// by using the Destructuring Assignment Operator

// Example WITHOUT destruturing

const user = {
    name: "John Doe",
    age: 25,
};

const name = user.name;
const age = user.age;

console.log(name);
console.log(age);

// Example WITH destruturing

const anotherUser = {
    anotherName: "Han Chuan",
    anotherAge: 25,
};

const { anotherName, anotherAge } = anotherUser; //This is the destructuring
console.log(anotherName);
console.log(anotherAge);
// Basically, it's a fancy way of extracting values into individual variables.

const student = {
    studentName: "Alicia",
    studentAge: 18,
    studentGrade: "Diploma",
};

const { studentName, studentAge, studentGrade } = student;
console.log(studentName);
console.log(studentAge);
console.log(studentGrades);

// Destructuring a Nested Object

const player = {
    playerName: "Lee Sang-Hyeok",
    playerAge: 30,
    playerGame: "League of Legends",
    team: {
        teamName: "T1",
        position: "Mid Laner",
    },
};

const {
    playerName,
    playerAge,
    playerGame,
    team: { teamName, position },
} = player;

console.log(teamName);
console.log(position);

// Destructuring Arrays
const colors = ["red", "green", "yellow"];

const [firstColor, secondColor, thirdColor] = colors;
console.log(firstColor);
console.log(secondColor);
console.log(thirdColor);

// But Sir, can you use any other wordds to represent the colors?

const [lalala, lululu, lelele] = colors;

console.log(lalala);
console.log(lululu);
console.log(lelele);

// Yes! YOU CAN!!!

// Can you skip a position in an array?

const [iWatntFirstOne, , butSkipSecondOne] = colors;

console.log(iWatntFirstOne); //red
console.log(butSkipSecondOne); //yellow

// No Green

// Destructuring Function Parameters

function greetPerson(person) {
    console.log(`Hello, ${person.name}. You are ${person.age} years old`);
}
const person = {
    personName: "Ming Zhi",
    personAge: 18,
};
greetPerson(person);

// With Destructuring Function Parameters
// You are directly destruturing the arguement
function destrcutureGreetPerson({ personName, personAge }) {
    // Notice you do not have to specify person object anymore
    console.log(`Hello, ${personName}. You are ${personAge} years old`);
}
destrcutureGreetPerson(person);

// Default Values with Destructuring

// Using the 'person' object as an example, we can Destructuring and if there is a field with no actual value from the original object
// It's possible to give it a default value.

const { personName, personAge, profession = "student" } = person;
console.log(personName); // Ming Zhi
console.log(personAge); // 18
console.log(profession); // student

// Default Values for Array Destructuring

const fruits = ["apple", "orange"];

const [firstFruit, secondFruit, thirdFruit = "strawberry"] = fruits;

console.log(firstFruit);
console.log(secondFruit);
console.log(thirdFruit);
