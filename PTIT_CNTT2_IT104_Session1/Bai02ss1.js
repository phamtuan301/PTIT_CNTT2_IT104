
const a = 5;
const arr = [1, 2, 3];
try {
  a = 10; 
} catch (err) {
  console.log("Lỗi khi gán lại a:", err.message);
}
arr.push(4); 
console.log("Mảng sau khi thêm phần tử:", arr);
// arr.push(4):
// Không bị lỗi vì const chỉ ngăn việc gán lại biến arr, chứ không ngăn việc thay đổi nội dung bên trong mảng.
// const a = 5 rồi a = 10:
// Gây lỗi vì a là kiểu nguyên thủy (primitive value), và const ngăn hoàn toàn việc gán lại giá trị.