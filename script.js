// =====================================
// BIRTHDAY WEBSITE — MAIN SCRIPT
// =====================================

document.addEventListener("DOMContentLoaded", () => {

    const countNumber = document.getElementById("countNumber");

    // -------------------------------
    // COUNTDOWN 1 → 2 → 3
    // -------------------------------

    const numbers = ["1", "2", "3"];
    let current = 0;

    function countdown() {

        countNumber.textContent = numbers[current];

        // Restart animation
        countNumber.style.animation = "none";

        void countNumber.offsetWidth;

        countNumber.style.animation =
            "countdownNumber 1s ease forwards";

        current++;

        if (current < numbers.length) {

            setTimeout(countdown, 1100);

        } else {

            // After 3, reveal birthday page
            setTimeout(() => {

                showPage("birthday");

            }, 1200);
        }
    }

    // Start countdown
    setTimeout(countdown, 500);

});


// =====================================
// PAGE CHANGE
// =====================================

function showPage(pageId) {

    const pages = document.querySelectorAll(".page");

    pages.forEach(page => {
        page.classList.remove("active");
    });

    const nextPage =
        document.getElementById(pageId);

    if (!nextPage) return;

    setTimeout(() => {

        nextPage.classList.add("active");

    }, 100);

}


// =====================================
// SONG
// =====================================

function playSong() {

    const song =
        document.getElementById("naginSong");

    const status =
        document.getElementById("songStatus");

    if (!song) return;

    song.play()
        .then(() => {

            status.textContent =
                "Playing for you, Naginnn 🐍❤️";

        })
        .catch(() => {

            status.textContent =
                "Tap Play once more to start the song 🎵";

        });

}


// =====================================
// WHEN SONG ENDS
// =====================================

document.addEventListener(
    "DOMContentLoaded",
    () => {

        const song =
            document.getElementById("naginSong");

        if (!song) return;

        song.addEventListener(
            "ended",
            () => {

                const status =
                    document.getElementById("songStatus");

                if (status) {

                    status.textContent =
                        "Hope you liked it, Naginnn ❤️";

                }

            }
        );

    }
);