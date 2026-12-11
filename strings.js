//1 задание
const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase(). slice(0,1) + sentence.trim(). slice(1))

//2 задание
const name = "Иван";
const surn = "Иванов";
const group = "ИСР-21";
const m = 4.75;
console.log(`Студент ${name} ${surn}, группа ${group}, средний балл: ${m}`);

//3 задание
const parts = "2025-03-15".split("-");
const date = `${parts[2]}.${parts[1]}.${parts[0]}`
console.log(date)

//4 задание
const nodejstext = "Node.js разработчик";
const start = nodejstext.startsWith("Node");
const end = nodejstext.endsWith("разработчик");
console.log("Начинается на Node:", start);
console.log("Оканчивается на 'разработчик':", end);

//5 задание
console.log("42".padStart(8, "0"))