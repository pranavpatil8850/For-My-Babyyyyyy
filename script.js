const heartsContainer = document.getElementById("hearts");

function createHeart() {
  const heart = document.createElement("div");

  heart.classList.add("floating-heart");
  heart.innerHTML = "♥";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = 12 + Math.random() * 20 + "px";
  heart.style.animationDuration = 5 + Math.random() * 5 + "s";

  heartsContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createHeart, 500);

document.getElementById("startBtn").addEventListener("click", () => {
  document.querySelector(".welcome-card").classList.add("hidden");

  document.getElementById("apologyCard").classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.getElementById("surpriseBtn").addEventListener("click", () => {
  document.getElementById("apologyCard").classList.add("hidden");

  document.getElementById("finalCard").classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});

document.getElementById("loveBtn").addEventListener("click", () => {
  document.getElementById("hugMessage").classList.remove("hidden");
});

// Reveal the 10 reasons

document.querySelectorAll(".reason").forEach((button) => {
  button.addEventListener("click", () => {
    document.getElementById("reasonMessage").textContent =
      button.dataset.message;
  });
});

// Open secret letter

document.getElementById("secretBtn").addEventListener("click", () => {
  const letter = document.getElementById("secretLetter");

  letter.classList.toggle("hidden");

  document.getElementById("secretBtn").textContent = letter.classList.contains(
    "hidden",
  )
    ? "💌 Open Your Secret Letter"
    : "💗 Close Your Secret Letter";
});

// Magical hug animation

document.getElementById("loveBtn").addEventListener("click", () => {
  document.getElementById("hugMessage").classList.remove("hidden");

  for (let i = 0; i < 25; i++) {
    const heart = document.createElement("span");

    heart.className = "hug-burst";
    heart.textContent = ["❤️", "💕", "💗", "💖", "✨"][i % 5];

    heart.style.setProperty("--move", Math.random() * 400 - 200 + "px");

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 2500);
  }
});
