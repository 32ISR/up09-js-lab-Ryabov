// Задача1
const sentence = "  javascript — это просто!  "
console.log(sentence.trim().toUpperCase().slice())

// Задача2
const name = "Рябов Сергей"
const group = "ИСР-32"
const points = 4.05
console.log(`Студент ${name.trim()}, группа ${group}, средний балл: ${points}`)

// Задача3
dateEn = "2025-03-15"
dateRu = dateEn.split("-") 
dateRu = dateRu[2] + "-" + dateRu[1] + "-" + dateRu[0]
console.log(dateRu)

// Задача4
text = "Node.js разработчик"
console.log(text.startsWith("Node"))
console.log(text.endsWith("разработчик"))

// Задача5
let num = 42
let formating = String(num).padStart(8, "0")
console.log(formating)
