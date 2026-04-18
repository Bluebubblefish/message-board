// 获取元素
const input = document.getElementById("messageInput");
const button = document.getElementById("submitBtn");
const list = document.getElementById("messageList");

// 点击提交
button.addEventListener("click", async () => {
  const text = input.value;

  if (!text) return;

  // 发送到后端
  await fetch("http://localhost:3000/messages", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ message: text }),
  });

  input.value = "";
  loadMessages();
});

// 加载留言
async function loadMessages() {
  const res = await fetch("http://localhost:3000/messages");
  const data = await res.json();

  list.innerHTML = "";

  data.forEach((msg) => {
    const li = document.createElement("li");
    li.textContent = msg;
    list.appendChild(li);
  });
}

// 页面加载时执行
loadMessages();
