
const celebrateButton = document.getElementById("celebrateButton");
const fireworks = document.getElementById("fireworks");

celebrateButton.addEventListener("click", function() {

    fireworks.innerHTML = "";

    for (let i = 0; i < 80; i++) {
        const sparkle = document.createElement("span");

        sparkle.textContent = ["✨", "💙", "🎆", "⭐", "💫"][
            Math.floor(Math.random() * 5)
        ];

        sparkle.style.left = Math.random() * 100 + "%";
        sparkle.style.top = Math.random() * 80 + "%";
        sparkle.style.animationDelay = Math.random() * 2 + "s";

        fireworks.appendChild(sparkle);
    }

    celebrateButton.textContent = "Happy Birthday! 💙";

});
