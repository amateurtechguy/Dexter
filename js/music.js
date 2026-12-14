const music = document.getElementById("music");
music.volume = 1;
document.addEventListener(
  "click",
  () => {
    music.play();
  },
  { once: true },
);
