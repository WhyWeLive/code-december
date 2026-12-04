type SubjectType = { id: number; title: string; teacher: string };

const subjects: SubjectType[] = [
  { id: 1, title: "Math", teacher: "Viktoria" },
  { id: 2, title: "PE", teacher: "Max" },
  { id: 3, title: "Physics", teacher: "Egor" },
  { id: 4, title: "Music", teacher: "Maksim" },
  { id: 5, title: "Algorithm", teacher: "Eugene" },
];

subjects.forEach((element, index, array) => {
  console.log(`INDEX: ${index}, ELEMENT: ${JSON.stringify(element)}`);
});

const teachersArray = subjects.map((element, index, array) => {
  return element.teacher;
});
console.log("teachersArray", teachersArray);

const egorTeacher = subjects.find((element) => element.id === 3);
console.log("egorTeacher", egorTeacher);

const evenSubjects = subjects
  .filter((element) => element.id % 2 === 0)
  .map((element) => element.teacher);

console.log("evenSubjects", evenSubjects);

const items = ["gaming", "driving", "art", "drifting"];

// 0. добавить в items 10 элементов;
// 1. из массива items собрать массив объектов hobby;
// 2. каждый объект должен состоять из:
//    1. id - индекс элемента + 1;
//    2. title - значение элемента;
// 3. оставить только четные элементы по индексу;

// 4. вывести каждый элемент через forEach;
// 5. найти элемент, у которого нечетный id;