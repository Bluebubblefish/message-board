// 获取页面元素
const input = document.getElementById("messageInput");
const button = document.getElementById("submitBtn");
const list = document.getElementById("messageList");

// 点击提交留言
button.addEventListener("click", async () => {
  const text = input.value;

  // 防止提交空内容或空格
  if (!text.trim()) return;

  try {
    // 发送 POST 请求到后端
    await fetch("/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: text }),
    });

    // 清空输入框
    input.value = "";

    // 重新加载留言
    loadMessages();
  } catch (err) {
    console.error("提交失败:", err);
  }
});

// 加载留言列表
async function loadMessages() {
  try {
    const res = await fetch("/messages");
    const data = await res.json();

    // 清空列表
    list.innerHTML = "";

    // 渲染每条留言
    data.forEach((msg) => {
      const li = document.createElement("li");
      li.textContent = msg;
      list.appendChild(li);
    });
  } catch (err) {
    console.error("加载失败:", err);
  }
}

// 页面加载时执行
loadMessages();
