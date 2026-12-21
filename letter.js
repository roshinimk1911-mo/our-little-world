
const envelope = document.getElementById("envelope");
const openButton = document.getElementById("openLetter");
const hint = document.getElementById("letterHint");

openButton.addEventListener("click", function() {

    envelope.classList.toggle("open");

    if (envelope.classList.contains("open")) {

        openButton.textContent = "Close My Letter 💙";
        hint.textContent = "A little message, written from the heart.";

    } else {

        openButton.textContent = "Open My Letter 💌";
        hint.textContent = "A little surprise is waiting inside...";

    }

});
