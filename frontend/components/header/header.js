fetch("./components/header/header.html")
    .then(res => res.text())
    .then(html => {
        document.getElementById("header").innerHTML = html;
        renderAuth();
    })
    .catch(err => console.error("Header load error:", err));

function renderAuth() {
    const authArea = document.getElementById("authArea");
    if (!authArea) return;
    const user = JSON.parse(localStorage.getItem("user"));

    if (user) {
        authArea.innerHTML = `
            <div class="user-menu">
                <img src="${user.avatar || '../assets/default-avatar.png'}"
                     style="width:32px;height:32px;border-radius:50%">
                <span class="user-name">${user.name}</span>
                <span class="menu-btn" onclick="toggleMenu()">⋮</span>
                <div class="dropdown" id="dropdownMenu">
                    <a href="/chat/frontend/profile/profile.html">Thông tin cá nhân</a>
                    <button onclick="logout()">Đăng xuất</button>
                </div>
            </div>
        `;
    } else {
        authArea.innerHTML = `
            <a class="btn login" href="/chat/frontend/auth/login/login.html">Đăng nhập</a>
            <a class="btn register" href="/chat/frontend/auth/register/register.html">Đăng ký</a>
        `;
    }
}

function toggleMenu() {
    const menu = document.getElementById("dropdownMenu");
    menu.style.display = menu.style.display === "flex" ? "none" : "flex";
}

function logout() {
    localStorage.clear();
    window.location.href = "./index.html";
} 