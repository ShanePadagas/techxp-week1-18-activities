
const name = "Shane";
// SyntaxError: Caused by intentionally removing a closing brace, then fixed.
console.log(`Hello, ${name}! Welcome to JavaScript.`);

let score = 88;
if (score >= 90) {
    console.log("Excellent");
} else if (score >= 75) {
    console.log("Passed");
} else {
    console.log("Needs improvement");
}

console.log(`Passed: ${score >= 75}`);
const scoresToTest = [95, 88, 75, 74, 0];

for (const testScore of scoresToTest) {
    if (testScore >= 90) {
        console.log(`Score ${testScore}: Excellent`);
    } else if (testScore >= 75) {
        console.log(`Score ${testScore}: Passed`);
    } else {
        console.log(`Score ${testScore}: Needs improvement`);
    }
}

const qty = "5";
const price = 20;

console.log(qty + price); // Produces "520" because + joins a string and a number.

console.log(Number(qty) * price); // Converts qty to a number it produces 100.

console.log(qty == 5); //true
console.log(qty === 5); //false
// Use === because it compares both value and data type without implicit conversion.

function transmute(score) {
    if (score >= 90) {
        return "Excellent";
    } else if (score >= 75) {
        return "Passed";
    } else {
        return "Needs improvement";
    }
}


for (const score of scoresToTest) {
    console.log(`Score ${score}: ${transmute(score)}`);
}

const transmuteArrow = (score) => {
    if (score >= 90) {
        return "Excellent";
    } else if (score >= 75) {
        return "Passed";
    } else {
        return "Needs improvement";
    }
};

for (const score of scoresToTest) {
    console.log(`Score ${score}: ${transmute(score)} | Arrow: ${transmuteArrow(score)}`);
}

const classList = [
    { name: "Ana", score: 88, section: "3-A" },
    { name: "Ben", score: 92, section: "3-A" },
    { name: "Cara", score: 70, section: "3-B" },
    { name: "David", score: 85, section: "3-B" },
    { name: "Ella", score: 65, section: "3-A" }
];

const names = classList.map(student => student.name);
console.log("All names:", names);

const passedStudents = classList.filter(student => student.score >= 75);
console.log("Passing students:", passedStudents);

const sectionA = classList
    .filter(student => student.section === "3-A")
    .map(student => `${student.name} — ${student.score}%`);
console.log("Section 3-A:", sectionA);

const total = classList.reduce((sum, student) => sum + student.score, 0);
const average = (total / classList.length).toFixed(2);
console.log("Class average:", average);

console.log("Original class list:", classList);

const copy = classList;
copy[0].score = 100;

console.log("Original after changing copy:", classList);
// The original changes because copy and classList reference the same array and student objects.

const safeCopy = classList.map(student => ({ ...student }));
safeCopy[0].score = 95;

console.log("Original after changing safe copy:", JSON.stringify(classList, null, 2));
console.log("Safe copy:", JSON.stringify(safeCopy, null, 2));
// const prevents reassignment of the variable, but it does not prevent changes to the array or its contents.

// Restore the original score after demonstrating the reference trap.
classList[0].score = 88;

console.log("Final original class list:", classList);