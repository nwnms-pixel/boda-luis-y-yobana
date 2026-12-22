// ===============================
// 1. CUENTA REGRESIVA (23 Enero 2027 - 6:00 PM hora Perú)
// ===============================
const weddingDate = new Date("2027-01-23T18:00:00-05:00").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const distance = weddingDate - now;

  if (distance <= 0) {
    document.getElementById("countdown").innerHTML = "<p>¡Hoy es el gran día!</p>";
    return;
  }

  const days = Math.floor(distance / (1000 * 60 * 60 * 24));
  const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((distance % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}

setInterval(updateCountdown, 1000);
updateCountdown();

// ===============================
// 2. MÚSICA DE YOUTUBE (ID: IUs8kbsSkjQ)
// ===============================
let player;
let isPlaying = false;

const tag = document.createElement("script");
tag.src = "https://www.youtube.com/iframe_api";
document.head.appendChild(tag);

window.onYouTubeIframeAPIReady = function () {
  player = new YT.Player("yt-player", {
    height: "1",
    width: "1",
    videoId: "IUs8kbsSkjQ",
    playerVars: {
      autoplay: 0,
      controls: 0,
      loop: 1,
      playlist: "IUs8kbsSkjQ"
    }
  });
};

const openBtn = document.getElementById("open-invitation-btn");
const welcomeOverlay = document.getElementById("welcome-overlay");
const toggleBtn = document.getElementById("music-toggle-btn");
const discIcon = document.getElementById("disc-icon");
const musicLabel = document.getElementById("music-label");

function updateMusicUI(playing) {
  isPlaying = playing;
  if (playing) {
    discIcon.textContent = "⏸";
    musicLabel.textContent = "Toca para pausar nuestra canción";
    toggleBtn.classList.add("playing");
  } else {
    discIcon.textContent = "▶";
    musicLabel.textContent = "Toca para reproducir nuestra canción";
    toggleBtn.classList.remove("playing");
  }
}

openBtn.addEventListener("click", () => {
  welcomeOverlay.classList.add("hidden");
  if (player && typeof player.playVideo === "function") {
    player.playVideo();
    updateMusicUI(true);
  }
});

toggleBtn.addEventListener("click", () => {
  if (!player || typeof player.playVideo !== "function") return;
  if (isPlaying) {
    player.pauseVideo();
    updateMusicUI(false);
  } else {
    player.playVideo();
    updateMusicUI(true);
  }
});

// ===============================
// 3. ANIMACIÓN SUAVE AL HACER SCROLL
// ===============================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));