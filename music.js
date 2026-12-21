
const audio = document.getElementById("audioPlayer");

const playButton = document.getElementById("playButton");
const restartButton = document.getElementById("restartButton");
const muteButton = document.getElementById("muteButton");

const progressBar = document.getElementById("progressBar");
const currentTime = document.getElementById("currentTime");
const duration = document.getElementById("duration");

const musicDisc = document.getElementById("musicDisc");
const visualizer = document.getElementById("visualizer");

// Convert seconds into minutes and seconds
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) {
        return "0:00";
    }

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return minutes + ":" +
        String(remainingSeconds).padStart(2, "0");
}

// Play and Pause Music
playButton.addEventListener("click", async function() {

    if (audio.paused) {

        try {
            await audio.play();

            playButton.textContent = "❚❚";
            musicDisc.classList.add("playing");
            visualizer.classList.add("playing");

        } catch (error) {

            console.error("Music Error:", error);

            alert("Music cannot play! Please check your MP3 file.");

        }

    } else {

        audio.pause();

        playButton.textContent = "▶";
        musicDisc.classList.remove("playing");
        visualizer.classList.remove("playing");

    }

});

// Restart Music
restartButton.addEventListener("click", async function() {

    audio.currentTime = 0;

    try {
        await audio.play();

        playButton.textContent = "❚❚";
        musicDisc.classList.add("playing");
        visualizer.classList.add("playing");

    } catch (error) {
        console.error("Restart Error:", error);
    }

});

// Mute and Unmute
muteButton.addEventListener("click", function() {

    audio.muted = !audio.muted;

    muteButton.textContent = audio.muted ? "🔇" : "🔊";

});

// Display Song Duration
audio.addEventListener("loadedmetadata", function() {

    duration.textContent = formatTime(audio.duration);

});

// Update Music Progress
audio.addEventListener("timeupdate", function() {

    currentTime.textContent = formatTime(audio.currentTime);

    if (audio.duration) {
        progressBar.value =
            (audio.currentTime / audio.duration) * 100;
    }

});

// Move Music Progress Bar
progressBar.addEventListener("input", function() {

    if (audio.duration) {
        audio.currentTime =
            (progressBar.value / 100) * audio.duration;
    }

});

// When Song Ends
audio.addEventListener("ended", function() {

    playButton.textContent = "▶";

    musicDisc.classList.remove("playing");
    visualizer.classList.remove("playing");

    progressBar.value = 0;

});
