const bookElement = document.getElementById("book");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const pageStatus = document.getElementById("pageStatus");
const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

let pageFlip;

function updateControls() {
  if (!pageFlip) return;
  const current = pageFlip.getCurrentPageIndex();
  const total = pageFlip.getPageCount();
  prevBtn.disabled = current === 0;
  nextBtn.disabled = current >= total - 1;

  if (current === 0) {
    pageStatus.textContent = "Cover";
  } else if (current === total - 1) {
    pageStatus.textContent = "Sampul belakang";
  } else {
    pageStatus.textContent = `Halaman ${current}–${Math.min(current + 1, total - 2)}`;
  }
}

window.addEventListener("load", () => {
  if (!window.St || !window.St.PageFlip) {
    pageStatus.textContent = "Periksa koneksi internet";
    return;
  }

  pageFlip = new St.PageFlip(bookElement, {
    width: 360,
    height: 480,
    size: "stretch",
    minWidth: 260,
    maxWidth: 600,
    minHeight: 320,
    maxHeight: 800,
    showCover: true,
    usePortrait: true,
    mobileScrollSupport: false,
    maxShadowOpacity: 0.28,
    flippingTime: 850,
    drawShadow: true,
    startPage: 0,
    autoSize: true
  });

  pageFlip.loadFromHTML(document.querySelectorAll(".page"));
  pageFlip.on("flip", updateControls);
  pageFlip.on("init", updateControls);
  updateControls();
});

prevBtn.addEventListener("click", () => pageFlip && pageFlip.flipPrev());
nextBtn.addEventListener("click", () => pageFlip && pageFlip.flipNext());

musicBtn.addEventListener("click", async () => {
  if (bgMusic.paused) {
    try {
      await bgMusic.play();
      musicBtn.innerHTML = "♫ <span>Matikan musik</span>";
    } catch (error) {
      alert("Tambahkan file musik bernama musik.mp3 ke folder music terlebih dahulu.");
    }
  } else {
    bgMusic.pause();
    musicBtn.innerHTML = "♫ <span>Putar musik</span>";
  }
});
