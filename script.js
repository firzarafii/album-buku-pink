
document.addEventListener("DOMContentLoaded", function () {

    // =================================
    // MENGAMBIL ELEMEN HTML
    // =================================

    const bookElement = document.getElementById("book");

    const prevBtn = document.getElementById("prevBtn");
    const nextBtn = document.getElementById("nextBtn");

    const pageIndicator = document.getElementById("pageIndicator");

    const music = document.getElementById("backgroundMusic");
    const musicBtn = document.getElementById("musicBtn");


    // =================================
    // CEK ELEMEN
    // =================================

    if (!bookElement || !prevBtn || !nextBtn || !pageIndicator) {
        console.error("Elemen buku tidak ditemukan.");
        return;
    }

    if (typeof St === "undefined" || !St.PageFlip) {
        console.error("Library PageFlip gagal dimuat.");
        alert("Buku gagal dimuat. Periksa koneksi internet.");
        return;
    }


    // =================================
    // UKURAN KHUSUS ANDROID & IPHONE
    // =================================

    const pageWidth = Math.max(
        260,
        Math.min(320, window.innerWidth - 32)
    );

    const pageHeight = Math.round(pageWidth * 1.375);

    bookElement.style.width = pageWidth + "px";
    bookElement.style.height = pageHeight + "px";


    // =================================
    // CEK FOTO
    // =================================

    const photos = document.querySelectorAll("#book img");

    photos.forEach(function (img) {

        img.addEventListener("load", function () {
            console.log("Foto berhasil dimuat:", img.src);
        });

        img.addEventListener("error", function () {
            console.error("Foto gagal dimuat:", img.src);
        });

    });


    // =================================
    // MEMBUAT BUKU
    // =================================

    const pageFlip = new St.PageFlip(bookElement, {

        width: pageWidth,
        height: pageHeight,

        size: "fixed",

        minWidth: pageWidth,
        maxWidth: pageWidth,

        minHeight: pageHeight,
        maxHeight: pageHeight,

        showCover: true,
        usePortrait: true,

        mobileScrollSupport: false,

        flippingTime: 750,

        maxShadowOpacity: 0.25,
        drawShadow: true,

        startPage: 0,

        autoSize: false,

        clickEventForward: true

    });


    // =================================
    // MEMUAT HALAMAN
    // =================================

    pageFlip.loadFromHTML(
        document.querySelectorAll("#book .page")
    );


    // =================================
    // INFORMASI HALAMAN
    // =================================

    function updatePageInfo() {

        const currentPage = pageFlip.getCurrentPageIndex();

        const totalPages = pageFlip.getPageCount();

        if (currentPage === 0) {

            pageIndicator.textContent = "Cover";

        } else if (currentPage === totalPages - 1) {

            pageIndicator.textContent = "End";

        } else {

            pageIndicator.textContent =
                currentPage + " / " + (totalPages - 2);

        }

        prevBtn.disabled = currentPage === 0;

        nextBtn.disabled = currentPage === totalPages - 1;

    }


    // =================================
    // TOMBOL NAVIGASI
    // =================================

    prevBtn.addEventListener("click", function () {

        pageFlip.flipPrev();

    });

    nextBtn.addEventListener("click", function () {

        pageFlip.flipNext();

    });


    // =================================
    // EVENT FLIP HALAMAN
    // =================================

    pageFlip.on("flip", function () {

        updatePageInfo();

    });

    updatePageInfo();


    // =================================
    // FITUR MUSIK
    // =================================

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


        // Ketika musik dimainkan
        music.addEventListener("play", function () {

            musicBtn.textContent = "♫ Pause Music";

        });


        // Ketika musik dijeda
        music.addEventListener("pause", function () {

            musicBtn.textContent = "♫ Play Music";

        });

    }

});
