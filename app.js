const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('🚀 Xin chào! Đây là đồ án môn Nền tảng phát triển phần mềm - Đã Deploy Tự Động!');
});

app.listen(3000, () => {
  console.log('Server chay tai http://localhost:3000');
});