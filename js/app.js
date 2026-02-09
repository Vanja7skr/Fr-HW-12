// Task 1
const user = {
  name: "John",
  hobby: "reading",
  premium: true,
};

user.mood = "happy";
user.hobby = "skydiving";
user.premium = false;

for (const key of Object.keys(user)) {
  console.log(`${key}:${user[key]}`);
}

// Task 2
function countProps(obj) {
  return Object.keys(obj).length;
}

console.log(countProps({ name: "John", age: 30, city: "Kyiv" }));
console.log(countProps({ a: 1, b: 2 }));

// Task 3
function findBestEmployee(employees) {
  let maxTasks = 0;
  let bestEmployee = "";

  for (const name in employees) {
    if (employees[name] > maxTasks) {
      maxTasks = employees[name];
      bestEmployee = name;
    }
  }

  return bestEmployee;
}
console.log(findBestEmployee({ john: 10, ann: 29, mike: 5 }));


// Task 4
function countTotalSalary(employees) {
  let total = 0;

  for (const name in employees) {
    total += employees[name];
  }

  return total;
}

console.log(countTotalSalary({ john: 1000, ann: 1500, mike: 800 }));
console.log(countTotalSalary({ kate: 2000, alex: 2500 }));

// Task 5
function getAllPropValues(arr, prop) {
  const values = [];

  for (const obj of arr) {
    if (prop in obj) {
      values.push(obj[prop]);
    }
  }

  return values;
}

const products = [
  { name: "Apple", price: 50, quantity: 10 },
  { name: "Banana", price: 30, quantity: 20 },
  { name: "Orange", price: 40, quantity: 15 },
];

console.log(getAllPropValues(products, "name"));
console.log(getAllPropValues(products, "price"));
console.log(getAllPropValues(products, "quantity"));

// Task 6
function calculateTotalPrice(allProducts, productName) {
  for (const product of allProducts) {
    if (product.name === productName) {
      return product.price * product.quantity;
    }
  }

  return 0;
}

console.log(calculateTotalPrice(products, "Apple"));
console.log(calculateTotalPrice(products, "Banana"));
console.log(calculateTotalPrice(products, "Orange"));
