//Задание 1
const p = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = p.reduce((acc, n) => acc + n, 0)
const b = sum / 8;
console.log(b.toFixed(2))

//Задание 2
const filt = p.filter(n => n > 3);
const format = filt.map(grade => `Оценка: ${grade}`);

console.log("Оценки:", format);

//Задание 3
const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"];
const sfruits = fruits.sort((a,b) => a.localeCompare(b))
.join(", ");
console.log(sfruits)

//Задание 4
const products = [
  { name: "Ноутбук", price: 75000 },
  { name: "Мышь", price: 1500 },
  { name: "Монитор", price: 32000 },
  { name: "Клавиатура", price: 3500 },
  { name: "Наушники", price: 8000 }
]
const filterProducts = products.filter(n => n.price < 10000);
console.log("Цена ниже 10 000:", filterProducts)

const nameProducts = products.map (n => n.name);
console.log("Названия товаров:", nameProducts)

const sumProducts = products.reduce((total, n) => total + n.price, 0)
console.log("Общая стоимость: ", sumProducts)

//Задание 5
const nums = [12, 45, 7, 33, 18]
const n40 = nums.some(n => n > 40);
console.log("Больше 40: ", n40)

const n5 = nums.every(n => n > 5);
console.log("Больше 5: ", n5)