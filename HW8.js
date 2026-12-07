// დავალება 1
for (let n=2; n <= 8; n++) {
  console.log(n);
}

//  დავალება 2
for (let nb=5; nb <= 35; nb+=4) {
  console.log(nb);
}

// დავალება 3
 let pproduct = 1;
for (let n=3; n <= 8; n++) {
  product *= n;
}
console.log(product);

// დავალება 4
let person = {
  firstName: "Eva",
  lastName: "Green",
  age: 25
};
console.log(person.firstName + " " + person.lastName)

// დავალება 5
let salary = 2300;
let bonus = 0;

if (salary === 1000) {
  bonus = salary * 0.20;
  } else if (salary > 1000 && salary <= 2000) {
  bonus = salary * 0.10;
} else if (salary > 2000 && salary <= 5000) {
  bonus = salary * 0.05;
} else {
  bonus = 0;
}

console.log(bonus);


// დავალება 6&7

const fruits = ["Apple", "Banana", "Orange"];
for (let i = 0; i < fruits.length; i++) {
  console.log(fruits[i]);
}
fruits.unshift("Grapes");
fruits.push("Pineapples");

console.log(fruits);

// დავალება 8
let product = 0;
for (let n=1; n <= 34; n++) {
    product += n;
}
console.log(product);