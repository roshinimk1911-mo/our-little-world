
const reasons = [
    "Your beautiful smile.",
    "The way you make me laugh.",
    "Your kindness.",
    "Your cute little habits.",
    "The way you talk.",
    "Your caring heart.",
    "Your dedication.",
    "Your beautiful eyes.",
    "Your sense of humour.",
    "Your presence makes moments special.",
    "Your confidence.",
    "Your honesty.",
    "The way you understand things.",
    "Your dreams and ambitions.",
    "Your adorable expressions.",
    "Your patience.",
    "Your strength.",
    "Your intelligence.",
    "Your little jokes.",
    "Your unique personality.",
    "The way you smile.",
    "Your determination.",
    "Your creativity.",
    "Your voice.",
    "Your positive energy.",
    "Your simplicity.",
    "Your enthusiasm.",
    "Your thoughtfulness.",
    "Your cute reactions.",
    "Your individuality.",
    "The memories we share.",
    "Our silly conversations.",
    "The little things you do.",
    "Your hardworking nature.",
    "Your big dreams.",
    "Your laughter.",
    "Your gentle side.",
    "Your curiosity.",
    "Your courage.",
    "Your wonderful spirit.",
    "Your favourite stories.",
    "Your little surprises.",
    "Your unique style.",
    "Your playful side.",
    "Your sincerity.",
    "Your ambitions.",
    "Your efforts.",
    "Your resilience.",
    "Your warmth.",
    "Simply being yourself.",
    "The happiness in your smile.",
    "Your way of seeing the world.",
    "Your determination to improve.",
    "Your thoughtful words.",
    "Your funny moments.",
    "Your enthusiasm for life.",
    "Your ability to inspire.",
    "Your wonderful dreams.",
    "Your memorable expressions.",
    "Your special qualities.",
    "Your sense of adventure.",
    "Your originality.",
    "Your calm nature.",
    "Your generosity.",
    "Your little achievements.",
    "Your passion.",
    "Your curiosity about life.",
    "Your beautiful personality.",
    "Your genuine nature.",
    "Your presence in my memories.",
    "Your silly side.",
    "Your dedication to your goals.",
    "Your sweet gestures.",
    "Your ability to make ordinary moments memorable.",
    "Your unique laugh.",
    "Your hopeful heart.",
    "Your thoughtful nature.",
    "Your beautiful dreams.",
    "Your confidence to be yourself.",
    "Your special way of expressing yourself.",
    "Your little victories.",
    "Your amazing potential.",
    "Your cheerful moments.",
    "Your determination to succeed.",
    "Your kindness to others.",
    "Your unforgettable memories.",
    "Your wonderful character.",
    "Your dreams for tomorrow.",
    "Your lovely smile.",
    "Your uniqueness.",
    "The person you are today.",
    "The person you are becoming.",
    "Your king of my life.",
    "Your strength during difficult times.",
    "Your little moments of happiness.",
    "Everything that makes you you.",
    "Because you are special.",
    "Just because you are YOU. 💙"
];

const reasonsGrid = document.getElementById("reasonsGrid");
const discoveredCount = document.getElementById("discoveredCount");
const progressBar = document.getElementById("reasonProgressBar");

let discovered = 0;

reasons.forEach(function(reason, index) {

    const card = document.createElement("div");

    card.classList.add("reason-card");

    card.innerHTML = `
        <span class="heart">♡</span>
        <span class="reason-number">REASON ${index + 1}</span>
        <p>Tap to reveal 💙</p>
    `;

    card.addEventListener("click", function() {

        if (!card.classList.contains("revealed")) {

            card.classList.add("revealed");

            card.innerHTML = `
                <span class="heart">💗</span>
                <span class="reason-number">REASON ${index + 1}</span>
                <p>${reason}</p>
            `;

            discovered++;

            discoveredCount.textContent = discovered;

            progressBar.style.width = discovered + "%";

        }

    });

    reasonsGrid.appendChild(card);

});
