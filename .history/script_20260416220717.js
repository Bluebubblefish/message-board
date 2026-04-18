const STORAGE_KEY = "messages";

window.onload = function () {
  const messages = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
  renderMessages(messages);
};

function addMessage() {
  const input = document.getElementById("messageInput");
  const text = input.value.trim();

  if (!text) return;

  const messages = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];

  messages.push({
    text,
    time: new Date().toLocaleString()
  });

  localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));

  renderMessages(messages);

  input.value = "";
}

function renderMessages(messages) {
  const list = document.getElementById("messageList");
  list.innerHTML = "";

  messages.forEach(msg => {
    const li = document.createElement("li");
    li.textContent = `${msg.text} (${msg.time})`;
    list.appendChild(li);
  });
}
