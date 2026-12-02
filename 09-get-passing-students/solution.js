const students = [
  { name: "Ali", grade: 85 },
  { name: "Sara", grade: 95 },
  { name: "Omar", grade: 45 },
  { name: "Lina", grade: 75 },
  { name: "Ahmad", grade: 30 }
];

function getPassingStudents(students) {
  return students
    .filter((student) => student.grade >= 60)
    .map((student) => student.name);
}

console.log(getPassingStudents(students));
