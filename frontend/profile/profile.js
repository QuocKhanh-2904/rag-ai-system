import { storage } from "../firebase.js";
import { ref, uploadBytes, getDownloadURL }
    from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";

const user = JSON.parse(localStorage.getItem("user"));

if (!user) {
    location.href = "../auth/login/login.html";
}

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const avatarInput = document.getElementById("avatarInput");
const avatarPreview = document.getElementById("avatarPreview");

// load data
nameInput.value = user.name || "";
emailInput.value = user.email || "";
avatarPreview.src = user.avatar || "../assets/default-avatar.png";

// upload avatar
avatarInput.addEventListener("change", async (e) => {

    const file = e.target.files[0];
    if (!file) return;

    try {

        const fileName = "avatars/" + Date.now() + "_" + file.name;

        const storageRef = ref(storage, fileName);

        await uploadBytes(storageRef, file);

        const downloadURL = await getDownloadURL(storageRef);

        avatarPreview.src = downloadURL;

        user.avatar = downloadURL;

        localStorage.setItem("user", JSON.stringify(user));

        // cập nhật avatar trên header ngay lập tức
        const headerAvatar = document.querySelector("#header img");
        if (headerAvatar) headerAvatar.src = downloadURL;

        alert("Upload avatar thành công");

    } catch (err) {

        console.error(err);
        alert("Upload avatar thất bại");

    }

});

// cập nhật profile
function updateProfile() {

    user.name = nameInput.value;

    if (passInput.value) {
        user.password = passInput.value;
    }

    localStorage.setItem("user", JSON.stringify(user));

    alert("Cập nhật thành công");

    // reload header để cập nhật tên
    if (typeof renderAuth === "function") {
        renderAuth();
    }
}

window.updateProfile = updateProfile;