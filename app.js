const { hasPassingGrade } = require('./utils.js');

const studentName = "Renson Pena";

const grades = [90, 98, 88, 87, 86];

const studentDetails = {
    major: "BSIT",
    year: 4
};

const calculateAverage = (grades) => {

    grades = (grades[0] + grades[1] + grades[2] + grades[3] + grades[4])  /5;

    return grades;    
};

const averageGrade = calculateAverage(grades);

console.log(`Student: ${studentName}`);
console.log("Major: " + studentDetails.major)
console.log("Year: " + studentDetails.year);
console.log(`Grades: ${grades}`);
console.log(`Average Grades: ${averageGrade}`);

if (hasPassingGrade (averageGrade)) {
    console.log("Congratulations! You have a passing average");
} else {
    console.log("You need to improve your average grade");
}