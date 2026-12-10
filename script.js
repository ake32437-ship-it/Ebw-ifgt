
 // ===================================
 // NAVIGASI HALAMAN UTAMA
 // ===================================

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


// ===================================
// AMPLOP SURAT
// ===================================

function openLetter() {
    const envelope = document.getElementById("envelope");

    envelope.classList.add("open");

    setTimeout(() => {
        showPage("greetingPage");
    }, 1100);
}


// ===================================
// UCAPAN ULANG TAHUN
// ===================================

const greetings = [
    "Selamat ulang tahun! ❤️ Semoga hari ini menjadi hari paling menyenangkan untukmu.",
    "Semoga semua impian dan harapanmu satu per satu bisa terwujud. ✨",
    "Jangan lupa jaga kesehatan, tetap semangat, dan jangan terlalu sering sedih ya!",
    "Terima kasih sudah menjadi kakak yang baik. Sekarang waktunya membuka hadiah! 🎁"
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


// ===================================
// KOTAK HADIAH
// ===================================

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
            "KADO TERBUKA! 🎉";

        setTimeout(() => {
            showPage("prankPage");
            startPrank();
        }, 1100);
    }
}


// ===================================
// PRANK IPHONE
// ===================================

let prankTimer = null;

function startPrank() {
    const progress = document.getElementById("loadingProgress");
    const message = document.getElementById("prankText");
    const delivery = document.getElementById("deliveryArea");

    let value = 0;

    // Reset tampilan prank
    progress.style.width = "0%";
    message.textContent = "Hadiah sedang diproses...";

    delivery.classList.add("hidden");

    document.getElementById("prankReveal")
        .classList.add("hidden");

    document.getElementById("prankButton")
        .classList.add("hidden");

    document.getElementById("deliveryCounter")
        .textContent = "Ketukan: 0 / 3";

    deliveryCount = 0;

    if (prankTimer) {
        clearInterval(prankTimer);
    }

    prankTimer = setInterval(() => {
        value += 10;

        progress.style.width = value + "%";

        if (value === 30) {
            message.textContent = "Memeriksa hadiah...";
        }

        if (value === 60) {
            message.textContent =
                "Menghubungkan ke pengiriman...";
        }

        if (value === 90) {
            message.textContent = "Hampir selesai...";
        }

        if (value >= 100) {
            clearInterval(prankTimer);
            prankTimer = null;

            message.textContent =
                "Pengiriman siap! Silakan konfirmasi.";

            delivery.classList.remove("hidden");
        }

    }, 400);
}


// ===================================
// KONFIRMASI PENGIRIMAN
// ===================================

let deliveryCount = 0;

function tapDelivery() {
    if (deliveryCount >= 3) return;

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


// ===================================
// HADIAH ASLI
// ===================================

function goToRealGift() {
    showPage("realGiftPage");
}


// ===================================
// SCRAPBOOK DIGITAL
// ===================================


const scrapbookPages = [

    `<h2>Happy Birthday! 🎂</h2>

     <img src="IMG-20240829-WA0001.jpg" class="memory-photo">

     <p>Selamat ulang tahun! moga sehat selalu, kurangi marah marahnya nanti cepet tua sama jangan lupa mandi😝.</p>

     <div class="decoration">😝 😁 🎵</div>`,

    `<h2>Happy Birthday! 🎂</h2>

     <img src="IMG-20261206-WA0000.jpg" class="memory-photo">

     <p>Semoga yang di cita citakan tercapai dan sehat selalu.</p>

     <div class="decoration">📷 💕 🌷</div>`,

    `<h2>For You 💌</h2>
 
     <img src="IMG-20261209-WA0012(1).jpg" class="memory-photo">

     <p>Nggak kerasa sekarang udah umur 25 tahun. Moga rezeki nya di permudah biar bisa ngasih THR🤭 xixixi.</p>

     <div class="decoration">💗 🧸 ✨</div>`,

    `<h2>Stay Happy! 🌸</h2>

     <img src="foto/foto4.jpg" class="memory-photo">

     <p>Jangan lupa bahagia. Kamu pantas mendapatkan banyak hal baik dalam hidup.</p>

     <div class="decoration">🎂 🎁 💖</div>`

];


let currentPage = 0;


// ===================================
// BUKA SCRAPBOOK
// ===================================

function openScrapbook() {

    document.querySelector(".book-cover")
        .classList.add("hidden");

    document.getElementById("bookPages")
        .classList.remove("hidden");

    currentPage = 0;

    showScrapbookPage();
}


// ===================================
// TAMPILKAN HALAMAN SCRAPBOOK
// ===================================

function showScrapbookPage() {

    document.getElementById("pageContent").innerHTML =
        scrapbookPages[currentPage];

    document.getElementById("pageNumber").textContent =
        `Page ${currentPage + 1} / ${scrapbookPages.length}`;
}


// ===================================
// PINDAH HALAMAN SCRAPBOOK
// ===================================

function changePage(direction) {

    currentPage += direction;

    if (currentPage < 0) {
        currentPage = 0;
    }

    if (currentPage >= scrapbookPages.length) {
        currentPage = scrapbookPages.length - 1;
    }

    showScrapbookPage();
}


function revealScrapbook() {
    const giftIntro = document.getElementById("realGiftIntro");
    const gift = document.querySelector("#realGiftIntro .real-gift");
    const scrapbook = document.getElementById("scrapbook");

    gift.style.pointerEvents = "none";
    gift.classList.add("opening");

    setTimeout(() => {
        giftIntro.classList.add("hidden");
        scrapbook.classList.remove("hidden");
    }, 800);
}
