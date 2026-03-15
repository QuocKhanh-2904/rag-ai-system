document.addEventListener("DOMContentLoaded", () => {
    fetch("./content/introduction.txt")
        .then(res => {
            if (!res.ok) throw new Error("Không tìm thấy file");
            return res.text();
        })
        .then(text => {
            document.getElementById("intro-text").innerText = text;
        })
        .catch(err => {
            console.error(err);
            document.getElementById("intro-text").innerText =
                "Không tải được nội dung giới thiệu.";
        });
});