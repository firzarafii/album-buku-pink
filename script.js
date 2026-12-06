
document.addEventListener("DOMContentLoaded", function () {

    // ==========================
    // PENGATURAN BUKU
    // ==========================

    const bookElement = document.getElementById("book");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");
    const pageIndicator = document.getElementById("pageIndicator");

    // Memastikan elemen tersedia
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
            console.error("Foto gagal dimuat:", img.getAttribute("src"));
        });

        img.addEventListener("load", function () {
            console.log("Foto berhasil dimuat:", img.getAttribute("src"));
        });

    });

    // ==========================
    // PAGE FLIP
    // ==========================

    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("Library PageFlip gagal dimuat.");
        alert("Library buku gagal dimuat. Periksa koneksi internet.");
        return;
    }

    const pageFlip = new St.PageFlip(bookElement, {

        width: 380,
        height: 480,

        size: "stretch",

        minWidth: 280,
        maxWidth: 760,

        minHeight: 350,
        maxHeight: 600,

        showCover: true,
        usePortrait: true,

        mobileScrollSupport: false,
        flippingTime: 800,

        maxShadowOpacity: 0.35,
        drawShadow: true,

        startPage: 0,
        autoSize: true,
        clickEventForward: true

    });

    // Memuat halaman buku
    pageFlip.loadFromHTML(
        document.querySelectorAll("#book .page")
    );

    // ==========================
    // NAVIGASI HALAMAN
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

    const music = document.getElementById("backgroundMusic");
    const musicBtn = document.getElementById("musicBtn");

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
