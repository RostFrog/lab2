import { grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade } from './main.js';

console.log("=== Анализ успеваемости ===");
console.log("Средний балл группы:", calculateAverage(grades).toFixed(2));
console.log("Лучший студент:", findTopStudent(grades));
console.log("Список должников (порог 60):", filterFailed(grades, 60));
console.log("Итоговый массив с буквенными оценками:");
console.table(addLetterGrade(grades));
