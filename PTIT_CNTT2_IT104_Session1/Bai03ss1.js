
const students = [
  { id: 1, name: "Nguyễn Văn A" },
  { id: 2, name: "Trần Văn B" },
  { id: 3, name: "Lê Văn C" }
];

students.forEach((student) => {
  console.log(`Xin chào ${student.name}! Mã số: ${student.id}.`);
});
