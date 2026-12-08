// Load the sounds into Howl objects
const sounds = {
  bass: new Howl({ src: ["bass.mp3"] }),
  snare: new Howl({ src: ["snare.mp3"] }),
  clap: new Howl({ src: ["clap.mp3"] }),
  cymbal: new Howl({ src: ["cymbal.mp3"] })
};

// Attach a click listener to each sound button
document.querySelectorAll("button[data-sound]").forEach(function (button) {
  button.addEventListener("click", function () {
    // Look up the data-sound value, then play it
    sounds[button.dataset.sound].play();
  });
});

// Update master volume when the sldier moves
document.getElementById("volume").addEventListener("input", function (event) {
  Howler.volume(event.target.value);
});