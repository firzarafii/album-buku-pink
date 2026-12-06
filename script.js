
document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // ELEMEN WEBSITE
    // ==========================

    const bookElement = document.getElementById("book");
    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");

    const music = document.getElementById("backgroundMusic");
    const musicBtn = document.getElementById("musicBtn");

    if (!bookElement || !prevBtn || !nextBtn || !pageIndicator) {
        console.error("Elemen buku tidak ditemukan.");
        return;
    }

    // ==========================
    // CEK FOTO
    // ==========================

    const photos = document.querySelectorAll("#book img");

    photos.forEach(function (img) {

        img.addEventListener("error", function () {
            console.error("Foto gagal dimuat:", img.src);
        });

        img.addEventListener("load", function () {
            console.log("Foto berhasil dimuat:", img.src);
        });

    });

    // ==========================
    // CEK PAGEFLIP
    // ==========================

    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("Library PageFlip gagal dimuat.");
        alert("Library buku gagal dimuat. Periksa koneksi internet.");
        return;
    }

    // ==========================
    // UKURAN BUKU
    // ==========================

    const isMobile = window.innerWidth <= 600;

    const pageWidth = isMobile ? 320 : 380;
    const pageHeight = isMobile ? 440 : 480;

    // ==========================
    // MEMBUAT BUKU
    // ==========================

    const pageFlip = new St.PageFlip(bookElement, {

        width: pageWidth,
        height: pageHeight,

        size: "stretch",

        minWidth: 260,
        maxWidth: 760,

        minHeight: 350,
        maxHeight: 600,

        showCover: true,
        usePortrait: true,

        mobileScrollSupport: true,
        flippingTime: 800,

        maxShadowOpacity: 0.25,
        drawShadow: true,

        startPage: 0,
        autoSize: true,

        clickEventForward: true

    });

    pageFlip.loadFromHTML(
        document.querySelectorAll("#book .page")
    );

    // ==========================
    // INFORMASI HALAMAN
    // ==========================

    function updatePageInfo() {

        const currentPage = pageFlip.getCurrentPageIndex();
        const totalPages = pageFlip.getPageCount();

        if (currentPage === 0) {

            pageIndicator.textContent = "Cover";

        } else if (currentPage === totalPages - 1) {

            pageIndicator.textContent = "End";

        } else {

            pageIndicator.textContent =
                `${currentPage} / ${totalPages - 2}`;

        }

        prevBtn.disabled = currentPage === 0;
        nextBtn.disabled = currentPage === totalPages - 1;

    }

    // ==========================
    // TOMBOL NAVIGASI
    // ==========================

    prevBtn.addEventListener("click", function () {
        pageFlip.flipPrev();
    });

    nextBtn.addEventListener("click", function () {
        pageFlip.flipNext();
    });

    pageFlip.on("flip", function () {
        updatePageInfo();
    });

    updatePageInfo();

    // ==========================
    // FITUR MUSIK
    // ==========================

    if (music && musicBtn) {

        musicBtn.addEventListener("click", function () {

            if (music.paused) {

                music.play()
                    .then(function () {
                        musicBtn.textContent = "♫ Pause Music";
                    })
                    .catch(function (error) {
                        console.error("Musik gagal diputar:", error);

                        alert(
                            "Musik gagal diputar. Pastikan file music/musik.mp3 tersedia."
                        );
                    });

            } else {

                music.pause();
                musicBtn.textContent = "♫ Play Music";

            }

        });

        music.addEventListener("play", function () {
            musicBtn.textContent = "♫ Pause Music";
        });

        music.addEventListener("pause", function () {
            musicBtn.textContent = "♫ Play Music";
        });

    }

});
