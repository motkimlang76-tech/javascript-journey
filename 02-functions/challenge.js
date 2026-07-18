//🧩 Challenge 1: Shopping Cart Total (Easy)
function calculateTotal(price, quantity) {
  let total = price * quantity;
  return total;
}
let total = calculateTotal(25, 4);
console.log(total);

//🧩 Challenge 2: Check Age (Easy)
function checkAge(age) {
  if (age >= 18) {
    return "Adult";
  } else {
    return "Minor";
  }
}

let result = checkAge(20);
console.log(result);

//🧩 Challenge 3: Calculate Salary (Medium)
function calculateSalary(hours, rate) {
  let salary = hours * rate;
  return salary;
}
let salary = calculateSalary(40, 5);
console.log(salary);

//🧩 Challenge 4: Shopping Discount (Medium) discountAmount=ចំនួនទឹកប្រាក់បញ្ចុះតម្លៃ
function applyDiscount(price, discountPercent) {
  let discountAmount = (price * discountPercent) / 100;
  let finalPrice = price - discountAmount;
  return finalPrice;
}
let finalPrice = applyDiscount(200, 10);
console.log(finalPrice);

//🛒 Challenge 5: Simple Store System
function calculateOrder(productName, price, quantity, discount) {
  let total = price * quantity;
  let discountAmount = (total * discount) / 100;
  let finalPrice = total - discountAmount;
  return {
    Product: productName,
    Total: finalPrice,
  };
}
let order = calculateOrder("Shoes", 50, 2, 10);
console.log(order);

//🧩 Challenge 6: Product Information
function createProduct(name, price, stock) {
  return {
    name: name,
    price: price,
    stock: stock,
  };
}
let product = createProduct("Laptop", 800, 5);
console.log(product);

//Next Challenge (Fix Version)🔥
function createProduct(name, price, stock) {
  return {
    name: name,
    price: price,
    stock: stock,
  };
}
let product1 = createProduct("Shoes", 50, 10);
let product2 = createProduct("Phone", 700, 5);

console.log(product1);
console.log(product2);

//🧩 Challenge 7: Check Product Stock (Easy)
function checkStock(productName, stock) {
  if (stock > 0) {
    return productName + " is available";
  } else {
    return productName + " is out of stock";
  }
}
console.log(checkStock("Laptop", 3));
console.log(checkStock("Phone", 0));

//🧩 Challenge 8: Calculate Cart (Medium)
function calculateCart(item1, item2) {
  let totalItems = 2;
  let totalPrice = item1.price + item2.price;
  return {
    totalItems: totalItems,
    totalPrice: totalPrice,
  };
}
let item1 = {
  name: "Shoes",
  price: 50,
};

let item2 = {
  name: "Shirt",
  price: 30,
};
let cart = calculateCart(item1, item2);
console.log(cart);

//🚀 Next Challenge 9: User Profile
function createUser(name, email, role) {
  return {
    username: name,
    email: email,
    role: role,
  };
}
let user = createUser("Kimlang", "test@gmail.com", "Developer");
console.log(user);

//Challenge 10: Real Store Order 🔥
function createOrder(product, price, quantity, discount) {
  let total = price * quantity;
  let discountAmount = (total * discount) / 100;
  let finalPrice = total - discountAmount;
  return {
    product: product,
    quantity: quantity,
    total: finalPrice,
    status: "confirmed",
  };
}
let order = createOrder("Keyboard", 100, 2, 10);

console.log(order);
