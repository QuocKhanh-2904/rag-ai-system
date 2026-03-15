import { API_URL } from "../config.js";

/* =========================
   Kiểm tra đăng nhập
========================= */

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    alert("Vui lòng đăng nhập trước khi sử dụng chatbot");
    window.location.href = "../auth/login/login.html";
}

/* =========================
   DOM elements
========================= */

const chatMessages = document.getElementById("chatMessages");
const input = document.getElementById("messageInput");
const sendBtn = document.getElementById("sendBtn");

/* =========================
   Thêm tin nhắn vào chat
========================= */

function addMessage(type, text) {

    const div = document.createElement("div");
    div.classList.add("message");

    if (type === "user") {

        div.classList.add("user-message");
        div.innerHTML = `<strong>${user.name}</strong><br>${text}`;

    } else {

        div.classList.add("bot-message");
        div.innerHTML = `🤖 ${text}`;

    }

    chatMessages.appendChild(div);

    chatMessages.scrollTop = chatMessages.scrollHeight;
}

/* =========================
   Gửi tin nhắn tới backend
========================= */

async function sendMessage() {

    const message = input.value.trim();

    if (!message) return;

    addMessage("user", message);

    input.value = "";

    try {

        const response = await fetch(`${API_URL}/api/chat`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        addMessage("bot", data.reply);

    } catch (error) {

        console.error(error);

        addMessage("bot", "⚠️ Không thể kết nối tới server.");

    }

}

/* =========================
   Event gửi tin nhắn
========================= */

sendBtn.addEventListener("click", sendMessage);

input.addEventListener("keypress", function (e) {

    if (e.key === "Enter") {

        sendMessage();

    }

});

/* =========================
   Upload file (UI)
========================= */

document.addEventListener("DOMContentLoaded", () => {

    const mediaInput = document.getElementById("mediaInput");

    if (!mediaInput) return;

    mediaInput.addEventListener("change", function () {

        const file = this.files[0];

        if (!file) return;

        addMessage("user", `📎 Đã gửi file: ${file.name}`);

    });

});

/* =========================
   Welcome message
========================= */

addMessage("bot", "Xin chào! Tôi là AI trợ lý của hệ thống. Bạn cần hỏi gì?");