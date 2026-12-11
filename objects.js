//Задание 1
const book = {
  title: "Мастер и Маргарита",
  author: "Булгаков М.А.",
  year: 1967,
  pages: 480,
  available: true,
  info() {
    return `"${this.title}", ${this.author}, ${this.year} г., ${this.pages} стр`
  }
}
console.log(book.info())

//Задание 2
const {title, author, rating = 0} = book;
console.log("Название: ", title);
console.log("Автор: ", author);
console.log("Рейтинг: ", rating);

//Задание 3
const students = [
  { name: "Анна", grade: 4.8, passed: true },
  { name: "Борис", grade: 2.9, passed: false },
  { name: "Вера", grade: 3.5, passed: true },
  { name: "Григорий", grade: 4.1, passed: true },
  { name: "Дарья", grade: 2.5, passed: false },
]
const passedName = students.filter(students => students.passed)
.map(students => students.name)
console.log("Сдали:", passedName);

const top = students.find(students => students.grade > 4.5);
console.log("Выше 4.5:", top);

const total = students.reduce ((acc, students) => acc + students.grade, 0);
const average = (total / students.length).toFixed(2);
console.log("Средний балл:", average);

//Задание 4
function mergeUsers(user1, user2) {
    return {...user1, ...user2};
}
const u1 = { name: "Иван", age: 20, city: "Казань" }
const u2 = { name: "Иван Петров", email: "ivan@mail.ru", city: "Москва" }

const merged = mergeUsers(u1, u2)
console.log(merged);

//Задание 5
function countByField(arr, field) {
  return arr.reduce((acc, item) => {
    const v = item[field];
    acc[v] = (acc[v] || 0) + 1;
    return acc;
  }, {});
}
console.log(countByField(students, "passed"));
