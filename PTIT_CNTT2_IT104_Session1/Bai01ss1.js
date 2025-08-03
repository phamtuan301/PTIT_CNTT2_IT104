for (let i = 0; i <= 5; i++) {
  console.log("Giá trị trong vòng lặp:", i);
}
try {
  console.log("Giá trị ngoài vòng lặp:", i);
} catch (error) {
  console.log("Lỗi:", error.message);
}
