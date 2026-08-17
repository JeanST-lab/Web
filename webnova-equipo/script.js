const themeButton = document.getElementById("themeButton");
const message = document.getElementById("message");

themeButton.addEventListener("click", () => {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        themeButton.textContent = "☀️";
        message.textContent = "Modo oscuro activado";
    } else {
        themeButton.textContent = "🌙";
        message.textContent = "Modo claro activado";
    }
});