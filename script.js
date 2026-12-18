document.getElementById("year").textContent = new Date().getFullYear();
document.getElementById("scrollSong").addEventListener("click", () => {
  document.getElementById("song").scrollIntoView({behavior:"smooth"});
});

const revealTargets = document.querySelectorAll(
  ".intro-grid, .section-heading, .photo-card, .video-card, .song-inner, .closing"
);

revealTargets.forEach((element) => element.classList.add("reveal"));

if ("IntersectionObserver" in window) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.12 });

  revealTargets.forEach((element) => revealObserver.observe(element));
} else {
  revealTargets.forEach((element) => element.classList.add("is-visible"));
}

const memoryLock = document.getElementById("memoryLock");
const lockForm = document.getElementById("lockForm");
const memoryCode = document.getElementById("memoryCode");
const lockError = document.getElementById("lockError");
const lockClose = document.getElementById("lockClose");
const songPlayer = document.getElementById("songPlayer");
const unlockSong = document.getElementById("unlockSong");
const songStatus = document.getElementById("songStatus");
let lockedDestination = "#memories";
let unlocked = false;

function openLock(destination = "#memories") {
  lockedDestination = destination;
  memoryLock.classList.add("is-open");
  memoryLock.setAttribute("aria-hidden", "false");
  lockError.textContent = "";
  memoryCode.value = "";
  document.body.classList.add("lock-active");
  window.setTimeout(() => memoryCode.focus(), 150);
}

function closeLock() {
  memoryLock.classList.remove("is-open");
  memoryLock.setAttribute("aria-hidden", "true");
  document.body.classList.remove("lock-active");
  memoryCode.blur();
}

document.querySelectorAll("[data-lock-target]").forEach((link) => {
  link.addEventListener("click", (event) => {
    if (!unlocked) {
      event.preventDefault();
      openLock(link.getAttribute("href"));
    }
  });
});

lockClose.addEventListener("click", closeLock);
memoryLock.querySelector(".lock-backdrop").addEventListener("click", closeLock);

unlockSong.addEventListener("play", () => {
  songStatus.textContent = "الأغنية تعمل الآن.";
});

unlockSong.addEventListener("pause", () => {
  if (!unlockSong.ended) songStatus.textContent = "الأغنية متوقفة مؤقتًا.";
});

unlockSong.addEventListener("error", () => {
  songStatus.textContent = "تعذّر تحميل ملف الأغنية. يمكنك المحاولة مرة أخرى من زر التشغيل.";
});

lockForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (memoryCode.value === "3050") {
    unlocked = true;
    document.querySelectorAll("[data-lock-section]").forEach((section) => {
      section.classList.remove("private-section");
    });
    songPlayer.hidden = false;
    songStatus.textContent = "جاري تشغيل الأغنية…";
    const playRequest = unlockSong.play();
    if (playRequest) {
      playRequest.catch(() => {
        songStatus.textContent = "لم يبدأ التشغيل تلقائيًا. اضغط تشغيل للاستماع.";
      });
    }
    closeLock();
    document.querySelector(lockedDestination)?.scrollIntoView({ behavior: "smooth" });
  } else {
    lockError.textContent = "الكود غير صحيح — حاول مرة أخرى.";
    memoryCode.select();
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && memoryLock.classList.contains("is-open")) closeLock();
});