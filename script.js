const pages = [
    "letterPage",
    "greetingPage",
    "giftPage",
    "prankPage",
    "realGiftPage"
];

function showPage(id) {
    pages.forEach(page => {
        document.getElementById(page).classList.remove("active");
    });

    document.getElementById(id).classList.add("active");
}

// AMPLOP
function openLetter() {
    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    setTimeout(() => {
        showPage("greetingPage");
    }, 1100);
}

// UCAPAN
const greetings = [
    "Selamat ulang tahun! ❤️ Semoga hari ini menjadi hari paling menyenangkan untukmu.",
    "Semoga semua impian dan harapanmu satu per satu bisa terwujud. ✨",
    "Jangan lupa jaga kesehatan, tetap semangat, dan jangan terlalu sering sedih ya!",
    "Terima kasih sudah menjadi seseorang yang spesial. Sekarang waktunya membuka hadiah! 🎁"
];

let greetingIndex = 0;

function nextGreeting() {
    greetingIndex++;

    if (greetingIndex < greetings.length) {
        document.getElementById("greetingText").textContent =
            greetings[greetingIndex];

        document.getElementById("greetingNumber").textContent =
            (greetingIndex + 1) + " / " + greetings.length;
    } else {
        showPage("giftPage");
    }
}

// KADO
let tapCount = 0;

function tapGift() {
    if (tapCount >= 3) return;

    tapCount++;

    const gift = document.getElementById("giftBox");

    document.getElementById("tapCounter").textContent =
        "Ketuk " + tapCount + " / 3";

    gift.classList.remove("tear-1", "tear-2");

    if (tapCount === 1) {
        gift.classList.add("tear-1");

        document.getElementById("giftInstruction").textContent =
            "Wah, pita kadonya mulai terbuka!";
    }

    if (tapCount === 2) {
        gift.classList.add("tear-2");

        document.getElementById("giftInstruction").textContent =
            "Bungkusnya mulai robek! Sedikit lagi...";
    }

    if (tapCount === 3) {
        gift.classList.add("opened");

        document.getElementById("giftInstruction").textContent =
            "KADO TERBUKA!";

        setTimeout(() => {
            showPage("prankPage");
            startPrank();
        }, 700);
    }
}

// PRANK IPHONE
function startPrank() {
    const progress = document.getElementById("loadingProgress");
    const message = document.getElementById("prankText");
    const delivery = document.getElementById("deliveryArea");

    let value = 0;

    const loading = setInterval(() => {
        value += 10;
        progress.style.width = value + "%";

        if (value === 30) {
            message.textContent = "Memeriksa hadiah...";
        }

        if (value === 60) {
            message.textContent = "Menghubungkan ke pengiriman...";
        }

        if (value === 90) {
            message.textContent = "Hampir selesai...";
        }

        if (value >= 100) {
            clearInterval(loading);

            message.textContent =
                "Pengiriman siap! Silakan konfirmasi.";

            delivery.classList.remove("hidden");
        }
    }, 400);
}

// KONFIRMASI PENGIRIMAN 3X
let deliveryCount = 0;

function tapDelivery() {
    deliveryCount++;

    document.getElementById("deliveryCounter").textContent =
        "Ketukan: " + deliveryCount + " / 3";

    if (deliveryCount >= 3) {
        document.getElementById("deliveryArea")
            .classList.add("hidden");

        document.getElementById("prankText")
            .textContent = "Pengiriman dibatalkan...";

        document.getElementById("prankReveal")
            .classList.remove("hidden");

        document.getElementById("prankButton")
            .classList.remove("hidden");
    }
}

// HADIAH ASLI
function goToRealGift() {
    showPage("realGiftPage");
}
