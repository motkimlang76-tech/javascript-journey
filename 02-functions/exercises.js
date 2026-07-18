// Learn:
// Practice:
// Challenge:
function sayHello(name) {
  console.log("Hello", name);
}
sayHello("Kimlang");
sayHello("Jonh");

//Exercises
function showFood(food) {
  console.log("Food:", food);
}
showFood("Pizza");
showFood("Shushi");
showFood("Hotpot");

//Exercises
function showProduct(productName, price) {
  console.log("Product:", productName);
  console.log("Price: $", price);
}
showProduct("T-Shirt", 20);
showProduct("Dress", 25);
showProduct("Skirt", 15);

//Return2
function multiply(a, b) {
  return a * b;
}
let result = multiply(5, 5);
console.log(result);

//Return3
function calculateDiscount(price, discount) {
  let discountValue = (price * discount) / 100;

  let finalPrice = price - discountValue;

  return finalPrice;
}

let result = calculateDiscount(100, 20);

console.log(result);
