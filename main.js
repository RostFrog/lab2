import { calculateAverage } from './modules/average.js';
import { findTopStudent } from './modules/topStudent.js';
import { filterFailed } from './modules/failed.js';
import { addLetterGrade } from './modules/letterGrade.js';

const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

export { grades, calculateAverage, findTopStudent, filterFailed, addLetterGrade };
