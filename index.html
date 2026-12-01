window.addEventListener("scroll", () => {
    const bar = document.getElementById("scrollProgress");
    if (!bar) return;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const scrolled = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
    bar.style.width = `${Math.min(100, Math.max(0, scrolled))}%`;
});

const kanaData = {
    hiragana: [
        { char: "あ", romaji: "a" }, { char: "い", romaji: "i" }, { char: "う", romaji: "u" }, { char: "え", romaji: "e" }, { char: "お", romaji: "o" },
        { char: "か", romaji: "ka" }, { char: "き", romaji: "ki" }, { char: "く", romaji: "ku" }, { char: "け", romaji: "ke" }, { char: "こ", romaji: "ko" },
        { char: "さ", romaji: "sa" }, { char: "し", romaji: "shi" }, { char: "す", romaji: "su" }, { char: "せ", romaji: "se" }, { char: "そ", romaji: "so" },
        { char: "た", romaji: "ta" }, { char: "ち", romaji: "chi" }, { char: "つ", romaji: "tsu" }, { char: "て", romaji: "te" }, { char: "と", romaji: "to" },
        { char: "な", romaji: "na" }, { char: "に", romaji: "ni" }, { char: "ぬ", romaji: "nu" }, { char: "ね", romaji: "ne" }, { char: "の", romaji: "no" },
        { char: "は", romaji: "ha" }, { char: "ひ", romaji: "hi" }, { char: "ふ", romaji: "fu" }, { char: "へ", romaji: "he" }, { char: "ほ", romaji: "ho" },
        { char: "ま", romaji: "ma" }, { char: "み", romaji: "mi" }, { char: "む", romaji: "mu" }, { char: "め", romaji: "me" }, { char: "も", romaji: "mo" },
        { char: "や", romaji: "ya" }, { char: "ゆ", romaji: "yu" }, { char: "よ", romaji: "yo" },
        { char: "ら", romaji: "ra" }, { char: "り", romaji: "ri" }, { char: "る", romaji: "ru" }, { char: "れ", romaji: "re" }, { char: "ろ", romaji: "ro" },
        { char: "わ", romaji: "wa" }, { char: "を", romaji: "wo" }, { char: "ん", romaji: "n" }
    ],
    katakana: [
        { char: "ア", romaji: "a" }, { char: "イ", romaji: "i" }, { char: "ウ", romaji: "u" }, { char: "エ", romaji: "e" }, { char: "オ", romaji: "o" },
        { char: "カ", romaji: "ka" }, { char: "キ", romaji: "ki" }, { char: "ク", romaji: "ku" }, { char: "ケ", romaji: "ke" }, { char: "コ", romaji: "ko" },
        { char: "サ", romaji: "sa" }, { char: "シ", romaji: "shi" }, { char: "ス", romaji: "su" }, { char: "セ", romaji: "se" }, { char: "ソ", romaji: "so" },
        { char: "タ", romaji: "ta" }, { char: "チ", romaji: "chi" }, { char: "ツ", romaji: "tsu" }, { char: "テ", romaji: "te" }, { char: "ト", romaji: "to" },
        { char: "ナ", romaji: "na" }, { char: "ニ", romaji: "ni" }, { char: "ヌ", romaji: "nu" }, { char: "ネ", romaji: "ne" }, { char: "ノ", romaji: "no" },
        { char: "ハ", romaji: "ha" }, { char: "ヒ", romaji: "hi" }, { char: "フ", romaji: "fu" }, { char: "ヘ", romaji: "he" }, { char: "ホ", romaji: "ho" },
        { char: "マ", romaji: "ma" }, { char: "ミ", romaji: "mi" }, { char: "ム", romaji: "mu" }, { char: "メ", romaji: "me" }, { char: "モ", romaji: "mo" },
        { char: "ヤ", romaji: "ya" }, { char: "ユ", romaji: "yu" }, { char: "ヨ", romaji: "yo" },
        { char: "ラ", romaji: "ra" }, { char: "リ", romaji: "ri" }, { char: "ル", romaji: "ru" }, { char: "レ", romaji: "re" }, { char: "ロ", romaji: "ro" },
        { char: "ワ", romaji: "wa" }, { char: "ヲ", romaji: "wo" }, { char: "ン", romaji: "n" }
    ]
};

const kaiwaTopics = {
    perkenalan: {
        title: "Situasi: Perkenalan Diri (Jikoshoukai)",
        dialogs: [
            { sender: "A", name: "Tanaka", jp: "はじめまして。たなかです。よろしくおねがいします。", romaji: "Hajimemashite. Tanaka desu. Yoroshiku onegaishimasu.", id: "Salam kenal. Saya Tanaka. Mohon bantuannya." },
            { sender: "B", name: "Haidar", jp: "はじめまして。ハイダルです。インドネシアからきました。", romaji: "Hajimemashite. Haidaru desu. Indoneshia kara kimashita.", id: "Salam kenal. Saya Haidar. Saya datang dari Indonesia." },
            { sender: "A", name: "Tanaka", jp: "にほんごがじょうずですね。", romaji: "Nihongo ga jouzu desu ne.", id: "Bahasa Jepang Anda bagus ya." },
            { sender: "B", name: "Haidar", jp: "いいえ、まだまだです。がんばります。", romaji: "Iie, mada mada desu. Ganbarimasu.", id: "Tidak kok, masih belajar. Saya akan berusaha." }
        ]
    },
    kampus: {
        title: "Situasi: Di Kampus",
        dialogs: [
            { sender: "A", name: "Haidar", jp: "すみません、きょうしつはどこですか？", romaji: "Sumimasen, kyoushitsu wa doko desu ka?", id: "Permisi, ruang kelasnya di mana ya?" },
            { sender: "B", name: "Sato", jp: "あそこにみえますよ。さんかいです。", romaji: "Asoko ni miemasu yo. Sankai desu.", id: "Kelihatan di sana tuh. Di lantai tiga." },
            { sender: "A", name: "Haidar", jp: "ありがとうございます。じゅぎょうは何時に始まりますか？", romaji: "Arigatou gozaimasu. Jugyou wa nanji ni hajimarimasu ka?", id: "Terima kasih. Kelasnya mulai jam berapa?" },
            { sender: "B", name: "Sato", jp: "くじはんです。はやくいきましょう！", romaji: "Kuji han desu. Hayaku ikimashou!", id: "Jam setengah sembilan. Ayo cepat pergi!" }
        ]
    },
    supermarket: {
        title: "Situasi: Di Supermarket",
        dialogs: [
            { sender: "A", name: "Haidar", jp: "すみません、みずはどこにありますか？", romaji: "Sumimasen, mizu wa doko ni arimasu ka?", id: "Permisi, air mineral ada di mana?" },
            { sender: "B", name: "Staf", jp: "あちらのコーナーにありますよ。", romaji: "Achira no koonaa ni arimasu yo.", id: "Ada di bagian sebelah sana." },
            { sender: "A", name: "Haidar", jp: "これをふたつください。ふくろもお願いします。", romaji: "Kore o futatsu kudasai. Fukuro mo onegaishimasu.", id: "Minta ini dua. Kantong plastiknya juga tolong." },
            { sender: "B", name: "Staf", jp: "はい、ぜんぶで三百円になります。", romaji: "Hai, zenbu de sanbyaku-en ni narimasu.", id: "Baik, semuanya jadi 300 yen." }
        ]
    },
    restoran: {
        title: "Situasi: Di Restoran",
        dialogs: [
            { sender: "A", name: "Pelayan", jp: "いらっしゃいませ。なんめいさまですか？", romaji: "Irasshaimase. Nanmei-sama desu ka?", id: "Selamat datang. Berapa orang?" },
            { sender: "B", name: "Haidar", jp: "ひとりです。メニューをみせてもらえますか？", romaji: "Hitori desu. Menyuu o misete moraemasu ka?", id: "Sendiri. Boleh saya lihat menunya?" },
            { sender: "A", name: "Pelayan", jp: "はい、どうぞ。おくわしいものはおきまりですか？", romaji: "Hai, douzo. Ochuumon wa okimari desu ka?", id: "Ini silakan. Sudah menentukan pesanannya?" },
            { sender: "B", name: "Haidar", jp: "ラーメンをひとつください。あまりからくしないでください。", romaji: "Raamen o hitotsu kudasai. Amari karaku shinaide kudasai.", id: "Minta ramen satu porsi. Jangan terlalu pedas ya." }
        ]
    },
    alamat: {
        title: "Situasi: Menanyakan Alamat",
        dialogs: [
            { sender: "A", name: "Haidar", jp: "すみません、えきはちかいですか？", romaji: "Sumimasen, eki wa chikai desu ka?", id: "Permisi, stasiunnya dekat?" },
            { sender: "B", name: "Warga", jp: "はい、あるいてごふんぐらいですよ。", romaji: "Hai, aruite gofun gurai desu yo.", id: "Ya, jalan kaki sekitar lima menit kok." },
            { sender: "A", name: "Haidar", jp: "どうやっていきますか？", romaji: "Dou yatte ikimasu ka?", id: "Perginya lewat mana ya?" },
            { sender: "B", name: "Warga", jp: "まっすぐいって、みぎにまがってください。", romaji: "Massugu itte, migi ni magatte kudasai.", id: "Jalan lurus saja, lalu belok ke kanan." }
        ]
    }
};

let currentKaiwaTopic = "perkenalan";

const quizData = [
    { question: "Apa arti dari kata '水 (みず / Mizu)'?", options: ["Api", "Batu", "Air", "Angin"], answer: 2 },
    { question: "Aksara Hiragana dari bunyi 'KA' adalah...", options: ["き", "か", "く", "け"], answer: 1 },
    { question: "Apa arti Kanji '人'?", options: ["Orang", "Besar", "Api", "Buku"], answer: 0 }
];

let currentQuizIndex = 0;

function updateGreetingMarquee() {
    const el = document.getElementById("greetingMarqueeText");
    if (!el) return;

    const hour = new Date().getHours();
    let salam = "Konnichiwa! Selamat datang di nihongogasuki!";

    if (hour >= 4 && hour < 11) {
        salam = "Ohayou gozaimasu! Selamat datang di nihongogasuki!";
    } else if (hour >= 11 && hour < 18) {
        salam = "Konnichiwa! Selamat datang di nihongogasuki!";
    } else {
        salam = "Konbanwa! Selamat datang di nihongogasuki!";
    }

    el.textContent = salam;
}

function setDeviceMode(mode, btn) {
    document.body.classList.remove("view-mode-hp", "view-mode-laptop");

    if (mode === "hp") {
        document.body.classList.add("view-mode-hp");
    } else if (mode === "laptop") {
        document.body.classList.add("view-mode-laptop");
    }

    document.querySelectorAll(".device-btn").forEach(b => b.classList.remove("active"));
    if (btn) {
        btn.classList.add("active");
    } else {
        document.getElementById(`mode-${mode}`)?.classList.add("active");
    }

    try {
        localStorage.setItem("nihongogasuki_view_mode", mode);
    } catch (e) {}
}

function initDeviceMode() {
    let savedMode = "auto";
    try {
        savedMode = localStorage.getItem("nihongogasuki_view_mode") || "auto";
    } catch (e) {}
    setDeviceMode(savedMode);
}

function showFeature(featureId) {
    const targetId = featureId.toLowerCase();
    document.querySelectorAll('.feature-view').forEach(view => {
        view.style.display = 'none';
    });
    const selected = document.getElementById('feature-' + targetId);
    if (selected) selected.style.display = 'block';

    document.querySelectorAll('.nav-item').forEach(item => {
        item.classList.remove('active');
    });
    document.getElementById('nav-' + targetId)?.classList.add('active');
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

document.addEventListener("DOMContentLoaded", () => {
    initDeviceMode();
    updateGreetingMarquee();
    switchKana('hiragana');
    if (typeof kjInitKanji === 'function') kjInitKanji();
    if (typeof fnInitKosakata === 'function') fnInitKosakata();
    switchKaiwa('perkenalan');
    loadQuiz();
});

function switchKana(type) {
    const grid = document.getElementById('kanaGrid');
    if (!grid) return;
    document.getElementById('tab-hira')?.classList.toggle('active', type === 'hiragana');
    document.getElementById('tab-kata')?.classList.toggle('active', type === 'katakana');
    const data = kanaData[type] || [];
    grid.innerHTML = data.map(item => `
        <div class="kana-card">
            <div class="kana-main">${item.char}</div>
            <div class="kana-romaji">${item.romaji}</div>
        </div>
    `).join('');
}

function switchKaiwa(topicKey, btn) {
    if (!kaiwaTopics[topicKey]) return;
    currentKaiwaTopic = topicKey;

    const btns = document.querySelectorAll('#kaiwaTabs .tab-btn');
    if (btn) {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    } else {
        const idx = Object.keys(kaiwaTopics).indexOf(topicKey);
        btns.forEach((b, i) => b.classList.toggle('active', i === idx));
    }

    renderConversation();
}

function renderConversation() {
    const box = document.getElementById('conversationBox');
    const note = document.getElementById('kaiwaSituationNote');
    const topic = kaiwaTopics[currentKaiwaTopic];
    if (!box || !topic) return;

    if (note) note.textContent = topic.title;

    box.innerHTML = topic.dialogs.map(item => `
        <div class="chat-bubble ${item.sender === 'A' ? 'chat-left' : 'chat-right'}">
            <strong>${item.name}</strong>
            <p class="chat-jp">${item.jp}</p>
            <p class="chat-romaji">${item.romaji}</p>
            <p class="chat-id">${item.id}</p>
        </div>
    `).join('');
}

function loadQuiz() {
    const q = quizData[currentQuizIndex];
    const qTitle = document.getElementById('quizQuestion');
    const qOptions = document.getElementById('quizOptions');
    const feedback = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextQuizBtn');
    if (!qTitle || !q) return;

    qTitle.textContent = `${currentQuizIndex + 1}. ${q.question}`;
    feedback.textContent = '';
    nextBtn.style.display = 'none';
    qOptions.innerHTML = q.options.map((opt, idx) => `
        <button class="quiz-opt-btn" onclick="checkAnswer(${idx})">${opt}</button>
    `).join('');
}

function checkAnswer(selectedIdx) {
    const q = quizData[currentQuizIndex];
    const feedback = document.getElementById('quizFeedback');
    const nextBtn = document.getElementById('nextQuizBtn');
    if (selectedIdx === q.answer) {
        feedback.textContent = "Jawaban Benar!";
        feedback.style.color = "#4ade80";
    } else {
        feedback.textContent = `Jawaban Salah! Jawaban benar: ${q.options[q.answer]}`;
        feedback.style.color = "#f87171";
    }
    nextBtn.style.display = 'inline-block';
}

function nextQuestion() {
    currentQuizIndex = (currentQuizIndex + 1) % quizData.length;
    loadQuiz();
}
