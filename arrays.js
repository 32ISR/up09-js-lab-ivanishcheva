//Задание 1
const p = [4, 5, 3, 5, 2, 4, 5, 3]
const sum = p.reduce((acc, n) => acc + n, 0)
const b = sum / 8;
console.log(b.toFixed(2))

//Задание 2
const filt = p.filter(n => 3)

const o = p.map(filt)
console.log("Оценка:", o)