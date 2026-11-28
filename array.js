// задача1
const grades = [4, 5, 3, 5, 2, 4, 5, 3];
const average = grades.reduce((sum, grade) => sum + grade, 0) / grades.length
console.log(average.toFixed(2))

// задача2
const goodGrades = grades.filter(grade => grade > 3).map(grade => `Оценка: ${grade}`);
console.log(goodGrades);

// задача3
const fruits = ["банан", "яблоко", "вишня", "абрикос", "груша"]
fruits.sort();
console.log(fruits.join(", "));

// задача4
const products = [
    { name: "Ноутбук", price: 75000 },
    { name: "Мышь", price: 1500 },
    { name: "Монитор", price: 32000 },
    { name: "Клавиатура", price: 3500 },
    { name: "Наушники", price: 8000 }
];

const cheapProducts = products.filter(product => product.price < 10000)
const productNames = products.map(product => product.name)
const totalPrice = products.reduce((sum, product) => sum + product.price,0)
console.log(cheapProducts)
console.log(productNames)
console.log(totalPrice)

// задача5
const numbers = [12, 45, 7, 33, 18];
console.log(numbers.some(number => number > 40))
console.log(numbers.every(number => number > 5))
