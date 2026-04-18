const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// ⭐ 托管前端
app.use(express.static(path.join(__dirname, "public")));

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

// ⭐ 所有请求返回前端页面
app.get("*", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`服务器运行在端口 ${PORT}`);
});