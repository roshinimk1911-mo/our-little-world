
const blowButton = document.getElementById("blowButton");

const flames = document.querySelectorAll(".flame");

const message = document.getElementById("celebrationMessage");

const confettiContainer = document.getElementById("confettiContainer");

blowButton.addEventListener("click", function() {

    flames.forEach(function(flame) {
        flame.classList.add("off");
    });

    message.textContent =
        "🎉 HAPPY BIRTHDAY! Your wish deserves to come true! 💙";

    blowButton.textContent = "✨ Candles Blown Out!";

    blowButton.disabled = true;

    // Create falling confetti
    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti-piece");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            ["#77c8ff", "#ffffff", "#ff8fc7", "#ffd166"]
            [Math.floor(Math.random() * 4)];

        confetti.style.animationDelay = Math.random() * 2 + "s";

        confettiContainer.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 5000);

    }

});
