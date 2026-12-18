// დავალება 1
function findMaxNumber(m, n) {
    if (m > n) {
        return m;
    }   else if (n > m) {
        return n;
    } else {
        return 0;
    } 
}

let result = findMaxNumber(10, 20);
console.log(result);

// დავალება 2
function addNumbers(a, b) {
    return a + b;
}

let sum = addNumbers(10, 20);
console.log(sum);

// დავალება 3
function personInfo() {
    console.log("Mindia Bakuridze");
}
personInfo();

// დავალება 4
function personInfo(firstName, lastName) {
  return `${firstName} ${lastName}`;
}

let person = personInfo("Mindia", "Bakuridze");
console.log(person);

// დავალება 5
function multiplyNumber(n) {
  let product = 1;

  for (let i = 1; i <= n; i++) {
    product *= i;
  }

  return product;
}

let result = multiplyNumber(3);
console.log(result);

// student ობიექტი
let student = {
  firstName: "Mindia",
  lastName: "Bakuridze",
  age: 34,
  scores: [4, 7, 5, 3, 2],
  fullName: function () {
    return `${this.firstName} ${this.lastName}`;
  },
};

// დავალება 6
console.log(`${student.fullName()} ${student.age}`);

// დავალება 7
function calculateScore(scores) {
  let sum = 0;

  for (let i = 0; i < scores.length; i++) {
    sum += scores[i];
  }

  return sum;
}

let totalScore = calculateScore(student.scores);
console.log(totalScore);

// დავალება 8
console.log(student.firstName);
console.log(student.age);