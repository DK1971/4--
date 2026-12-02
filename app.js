// Data
let positionLatitude = 7; // Широта текущего положения
let positionLongitude = 10; // Долгота текущего положения
let addressLatitude = 20; // Широта пункта назначения
let addressLongitude = 5; // Долгота пункта назначения

// Определение разницы по широте и долготе
let differenceByX = addressLatitude - positionLatitude;
let differenceByY = addressLongitude - positionLongitude;

// Определение расстояние между точками
// Возведение в степень 0.5 эквивалентно извлечению квадратного корня
let distance = (differenceByX ** 2 + differenceByY ** 2) ** 0.5;

console.log(`Расстояние между точками: ${distance}`);
