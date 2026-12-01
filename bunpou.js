// bunpou.js
const bunpouData = [
    { level: "N5", pattern: "~ は ~ です", desc: "Pola kalimat dasar menyatakan identitas / status.", example: "わたしは はいだる です。(Saya adalah Haidar.)" },
    { level: "N4", pattern: "~ ています", desc: "Menyatakan kegiatan yang sedang berlangsung.", example: "いま ほんを よんでいます。(Sekarang sedang membaca buku.)" }
];

function filterBunpou(level, btn) {
    const grid = document.getElementById('bunpouGrid');
    if (!grid) return;

    if (btn) {
        document.querySelectorAll('#feature-bunpou .tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
    }

    const filtered = level === 'all' ? bunpouData : bunpouData.filter(b => b.level === level);

    grid.innerHTML = filtered.map(item => `
        <div class="bunpou-card">
            <span class="tag-badge">${item.level}</span>
            <h3 style="color: var(--primary-color); margin-bottom: 8px;">${item.pattern}</h3>
            <p>${item.desc}</p>
            <p style="margin-top: 10px; font-style: italic; color: var(--accent-blue); font-size: 0.9rem;">${item.example}</p>
        </div>
    `).join('');
}