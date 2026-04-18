const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

// ⭐ 关键：让服务器可以返回前端页面
app.use(express.static(__dirname));

// 模拟数据库
let messages = [];

// 获取所有留言
app.get("/messages", (req, res) => {
  res.json(messages);
});

// 添加留言
app.post("/messages", (req, res) => {
  const message = req.body.message;
  messages.push(message);
  res.json({ success: true });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});