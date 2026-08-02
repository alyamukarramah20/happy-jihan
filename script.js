// Ambil elemen musik
const music = document.getElementById("music");

// Isi pesan ucapan (sudah dibungkus dengan benar)
let text = `
Happy Birthday, My Dearest Cousin! 🎉🎂

Wishing you the happiest of birthdays! May God always bless you with a long, healthy life, endless joy, and peace that fills your heart every single day. May every path you take be made easy, every dream you hold dear be brought closer to reality, and every effort you make be rewarded with beautiful success.

This year marks such an exciting new chapter for you—you are about to step into college life, a wonderful journey full of new lessons, opportunities, and growth. May you find great wisdom in every knowledge you gain, true friends who walk beside you, and strength to overcome every challenge that comes your way. May your passion for learning always burn bright, and may you grow into an even more amazing, capable, and wonderful person that we all know you can be.

Thank you for being such an amazing, kind, and fun cousin—life is so much brighter with you around. We are all so proud of who you are and everything you are about to achieve.

May your special day be filled with warm smiles, sweet surprises, and so much love from everyone who cares about you. Here’s to your birthday, and to your incredible journey ahead! ❤️✨

Selamat Ulang Tahun, Sepupuku Tersayang! 🎉🎂

Tiada kata yang lebih indah selain memanjatkan puji syukur karena engkau kembali dipertemukan dengan hari ulang tahunmu. Semoga Tuhan selalu melimpahkan rahmat, kesehatan yang sempurna, serta kebahagiaan yang tak pernah putus kepadamu. Semoga setiap langkahmu senantiasa diberkahi, segala urusan dipermudah, dan setiap cita-cita yang kau rajut perlahan namun pasti akan terwujud satu per satu.

Tahun ini adalah babak baru yang sangat istimewa bagimu—sebentar lagi kau akan melangkah masuk ke dunia perkuliahan yang penuh warna dan tantangan. Semoga di sana kau menemukan ilmu yang bermanfaat, teman-teman yang tulus, serta pengalaman yang membentukmu menjadi pribadi yang semakin hebat, bijaksana, dan mandiri. Semoga semangat belajarmu tak pernah padam, dan setiap kesulitan yang kau temui nanti justru menjadi jalan yang mengantarkanmu menuju kesuksesan yang luar biasa.

Terima kasih sudah menjadi sepupu yang begitu baik, menyenangkan, dan selalu ada dalam suka maupun duka. Kehadiranmu selalu membawa keceriaan bagi kami semua. Semoga hari spesial ini dipenuhi dengan tawa hangat, kejutan manis, dan kasih sayang dari orang-orang terdekatmu.

Selamat merayakan hari lahirmu, dan selamat menyambut perjalanan hebatmu ke jenjang yang lebih tinggi! Kami semua sangat bangga padamu ❤️✨
`;

// Mulai tampilkan ucapan
function startBirthday() {
    document.getElementById("cover").style.display = "none";
    document.getElementById("content").style.display = "block";
    music.play();
    typing();
}

// Efek tulisan muncul satu per satu
function typing() {
    let i = 0;
    let area = document.getElementById("message");
    area.innerHTML = ""; // Kosongkan dulu agar tidak menumpuk

    let interval = setInterval(() => {
        area.innerHTML += text.charAt(i);
        i++;
        if (i >= text.length) {
            clearInterval(interval);
        }
    }, 50);
}

// Tiup lilin & kembang api
function blowCandle() {
    document.querySelector(".cake").innerHTML = "🎂💨";
    document.getElementById("firework").style.display = "block";
    document.getElementById("finish").style.display = "block";
    confetti();
}

// Efek confetti
function confetti() {
    for (let i = 0; i < 60; i++) {
        let item = document.createElement("div");
        item.innerHTML = "🎉";
        item.style.position = "fixed";
        item.style.left = Math.random() * 100 + "%";
        item.style.top = "-20px";
        item.style.fontSize = "30px";
        item.style.animation = "fall 3s linear forwards";
        item.style.pointerEvents = "none";

        document.body.appendChild(item);

        setTimeout(() => {
            item.remove();
        }, 3000);
    }
}

// Kontrol musik
function playMusic() {
    music.play();
}

function pauseMusic() {
    music.pause();
}
