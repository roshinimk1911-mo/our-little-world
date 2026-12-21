
const gifts = document.querySelectorAll(".gift-box");
const messageBox = document.getElementById("secretMessage");
const messageText = document.getElementById("messageText");

gifts.forEach(function(gift) {
    gift.addEventListener("click", function() {
        messageText.textContent = gift.dataset.message;
        messageBox.classList.add("show");
    });
});

document.getElementById("closeMessage").addEventListener("click", function() {
    messageBox.classList.remove("show");
});
