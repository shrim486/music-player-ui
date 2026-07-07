// Music Player UI

const playButton = document.querySelector(".play");
const progressBar = document.querySelector(".controls input");
const volumeBar = document.querySelector(".volume input");

let isPlaying = false;
let progress = 0;

// Default values
progressBar.value = 0;
volumeBar.value = 70;

// Play / Pause Button
playButton.addEventListener("click", () => {
    isPlaying = !isPlaying;

    if (isPlaying) {
        playButton.classList.remove("fa-circle-play");
        playButton.classList.add("fa-circle-pause");
    } else {
        playButton.classList.remove("fa-circle-pause");
        playButton.classList.add("fa-circle-play");
    }
});

// Fake Progress Animation
setInterval(() => {
    if (isPlaying) {
        progress++;

        if (progress > 100) {
            progress = 0;
        }

        progressBar.value = progress;
    }
}, 250);

// Playlist Card Hover Effect
document.querySelectorAll(".card").forEach(card => {

    card.addEventListener("mouseenter", () => {
        card.style.transform = "translateY(-8px) scale(1.03)";
    });

    card.addEventListener("mouseleave", () => {
        card.style.transform = "translateY(0) scale(1)";
    });

});

// Volume Percentage
volumeBar.addEventListener("input", () => {
    console.log("Volume:", volumeBar.value + "%");
});

// Navigation Button Click Animation
document.querySelectorAll(".buttons button").forEach(button => {

    button.addEventListener("click", () => {

        button.style.transform = "scale(0.9)";

        setTimeout(() => {
            button.style.transform = "scale(1)";
        }, 120);

    });

});

console.log("Music Player UI Loaded");