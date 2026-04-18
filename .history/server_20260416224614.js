const express = require("express");
const app = express();
const PORT = 3000;

// 允许解析 JSON
app.use(express.json());

// 存储留言（暂存在内存）
let messages = [];

// 获取留言
app.get("/messages", (req, res) => {
  res.json(messages);
});

// 提交留言
app.post("/messages", (req, res) => {
  const msg = req.body.message;

  if (!msg) {
    return res.status(400).json({ error: "内容不能为空" });
  }

  messages.push(msg);

  res.json({ success: true });
});

// 启动服务器
app.listen(PORT, () => {
  console.log(`服务器运行在 http://localhost:${PORT}`);
});
