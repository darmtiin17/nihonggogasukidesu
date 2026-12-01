// ==========================================
// DATA & LOGIKA KANJI (SAMA DENGAN KOSAKATA + KLIK BUKA ON/KUNYOMI)
// ==========================================

const kanjiData = [
    // N5 Dasar (dari daftar sebelumnya)
    { kanji: "人", onyomi: "ジン・ニン", kunyomi: "ひと", arti: "Orang", kate: "N5" },
    { kanji: "大", onyomi: "ダイ・タイ", kunyomi: "おお・きい", arti: "Besar", kate: "N5" },
    { kanji: "一", onyomi: "イチ・イツ", kunyomi: "ひと・つ", arti: "Satu", kate: "Angka" },
    { kanji: "分", onyomi: "フン・ブン", kunyomi: "わ・ける", arti: "Menit / Bagian", kate: "Waktu" },
    { kanji: "見", onyomi: "ケン", kunyomi: "み・る", arti: "Lihat", kate: "N5" },
    { kanji: "出", onyomi: "シュツ", kunyomi: "で・る・だ・す", arti: "Keluar", kate: "N5" },
    { kanji: "日", onyomi: "ニチ・ジツ", kunyomi: "ひ・か", arti: "Hari / Matahari", kate: "Waktu" },
    { kanji: "行", onyomi: "コウ・ギョウ", kunyomi: "い・く・ゆ・く", arti: "Pergi", kate: "N5" },
    { kanji: "前", onyomi: "ゼン", kunyomi: "まえ", arti: "Di depan / Sebelum", kate: "N5" },
    { kanji: "時", onyomi: "ジ", kunyomi: "とき", arti: "Waktu / Jam", kate: "Waktu" },
    { kanji: "生", onyomi: "セイ・ショウ", kunyomi: "い・きる・う・まれる", arti: "Kehidupan / Lahir", kate: "N5" },
    { kanji: "本", onyomi: "ホン", kunyomi: "もと", arti: "Buku / Asal", kate: "N5" },
    { kanji: "中", onyomi: "チュウ", kunyomi: "なか", arti: "Di dalam / Tengah", kate: "N5" },
    { kanji: "今", onyomi: "コン・キン", kunyomi: "いま", arti: "Sekarang", kate: "Waktu" },
    { kanji: "間", onyomi: "カン・ケン", kunyomi: "あいだ・ま", arti: "Interval / Antara", kate: "Waktu" },
    { kanji: "年", onyomi: "ネン", kunyomi: "とし", arti: "Tahun", kate: "Waktu" },
    { kanji: "子", onyomi: "シ・ス", kunyomi: "こ", arti: "Anak", kate: "N5" },
    { kanji: "長", onyomi: "チョウ", kunyomi: "なが・い", arti: "Panjang / Kepala", kate: "N5" },
    { kanji: "上", onyomi: "ジョウ", kunyomi: "うえ・あ・がる・のぼ・る", arti: "Di atas / Naik", kate: "N5" },
    { kanji: "入", onyomi: "ニュウ", kunyomi: "はい・る・い・れる", arti: "Masuk", kate: "N5" },
    { kanji: "後", onyomi: "ゴ・コウ", kunyomi: "あと・うし・ろ", arti: "Di belakang / Setelah", kate: "N5" },
    { kanji: "気", onyomi: "キ・ケ", kunyomi: "-", arti: "Semangat / Perasaan", kate: "N5" },
    { kanji: "来", onyomi: "ライ", kunyomi: "く・る・きた・る", arti: "Datang", kate: "N5" },
    { kanji: "話", onyomi: "ワ", kunyomi: "はな・す・はなし", arti: "Cerita / Berbicara", kate: "N5" },
    { kanji: "女", onyomi: "ジョ・ニョ", kunyomi: "おんな", arti: "Wanita", kate: "N5" },
    { kanji: "国", onyomi: "コク", kunyomi: "くに", arti: "Negara", kate: "N5" },
    { kanji: "金", onyomi: "キン・コン", kunyomi: "かね・かな", arti: "Emas / Uang", kate: "N5" },
    { kanji: "高", onyomi: "コウ", kunyomi: "たか・い", arti: "Tinggi / Mahal", kate: "N5" },
    { kanji: "下", onyomi: "カ・ゲ", kunyomi: "した・さ・げる・くだ・る", arti: "Di bawah / Turun", kate: "N5" },
    { kanji: "学", onyomi: "ガク", kunyomi: "まな・ぶ", arti: "Belajar", kate: "N5" },
    { kanji: "先", onyomi: "セン", kunyomi: "さき", arti: "Sebelum / Depan", kate: "N5" },
    { kanji: "外", onyomi: "ガイ・ゲ", kunyomi: "そと・ほか・はず・す", arti: "Di luar", kate: "N5" },
    { kanji: "何", onyomi: "カ", kunyomi: "なに・なん", arti: "Apa", kate: "N5" },
    { kanji: "男", onyomi: "ダン・ナン", kunyomi: "おとこ", arti: "Laki-laki", kate: "N5" },
    { kanji: "名", onyomi: "メイ・ミョウ", kunyomi: "な", arti: "Nama", kate: "N5" },
    { kanji: "月", onyomi: "ゲツ・ガツ", kunyomi: "つき", arti: "Bulan", kate: "Waktu" },
    { kanji: "小", onyomi: "ショウ", kunyomi: "ちい・さい・こ・お", arti: "Kecil", kate: "N5" },
    { kanji: "聞", onyomi: "ブン・モン", kunyomi: "き・く・き・こえる", arti: "Dengar / Bertanya", kate: "N5" },
    { kanji: "食", onyomi: "ショク", kunyomi: "た・べる・く・う", arti: "Makan", kate: "N5" },
    { kanji: "書", onyomi: "ショ", kunyomi: "か・く", arti: "Tulis", kate: "N5" },
    { kanji: "山", onyomi: "サン", kunyomi: "やま", arti: "Gunung", kate: "N5" },
    { kanji: "電", onyomi: "デン", kunyomi: "-", arti: "Listrik", kate: "N5" },
    { kanji: "二", onyomi: "ニ", kunyomi: "ふた・つ", arti: "Dua", kate: "Angka" },
    { kanji: "車", onyomi: "シャ", kunyomi: "くるま", arti: "Mobil / Kendaraan", kate: "N5" },
    { kanji: "水", onyomi: "スイ", kunyomi: "みず", arti: "Air", kate: "N5" },
    { kanji: "木", onyomi: "モク・ボク", kunyomi: "き・こ", arti: "Pohon / Kayu", kate: "N5" },
    { kanji: "母", onyomi: "ボ", kunyomi: "はは・かあ", arti: "Ibu", kate: "N5" },
    { kanji: "校", onyomi: "コウ", kunyomi: "-", arti: "Sekolah", kate: "N5" },
    { kanji: "父", onyomi: "フ", kunyomi: "ちち・とう", arti: "Ayah", kate: "N5" },
    { kanji: "白", onyomi: "ハク・ビャク", kunyomi: "しろ・しろい", arti: "Putih", kate: "N5" },
    { kanji: "語", onyomi: "ゴ", kunyomi: "かた・る", arti: "Kata / Bahasa", kate: "N5" },
    { kanji: "十", onyomi: "ジュウ・ジッ", kunyomi: "とお・そ", arti: "Sepuluh", kate: "Angka" },
    { kanji: "万", onyomi: "マン・バン", kunyomi: "-", arti: "Sepuluh ribu", kate: "Angka" },
    { kanji: "友", onyomi: "ユウ", kunyomi: "とも", arti: "Teman", kate: "N5" },
    { kanji: "川", onyomi: "セン", kunyomi: "かわ", arti: "Sungai", kate: "N5" },
    { kanji: "三", onyomi: "サン", kunyomi: "み・っつ", arti: "Tiga", kate: "Angka" },
    { kanji: "天", onyomi: "テン", kunyomi: "あめ・あま", arti: "Langit / Surga", kate: "N5" },
    { kanji: "東", onyomi: "トウ", kunyomi: "ひがし", arti: "Timur", kate: "N5" },
    { kanji: "半", onyomi: "ハン", kunyomi: "なか・ば", arti: "Setengah", kate: "Waktu" },
    { kanji: "北", onyomi: "ホク", kunyomi: "きた", arti: "Utara", kate: "N5" },
    { kanji: "火", onyomi: "カ", kunyomi: "ひ・ほ", arti: "Api", kate: "N5" },
    { kanji: "土", onyomi: "ド・ト", kunyomi: "つち", arti: "Tanah", kate: "N5" },
    { kanji: "南", onyomi: "ナン", kunyomi: "みなみ", arti: "Selatan", kate: "N5" },
    { kanji: "千", onyomi: "セン", kunyomi: "ち", arti: "Seribu", kate: "Angka" },
    { kanji: "西", onyomi: "セイ・サイ", kunyomi: "にし", arti: "Barat", kate: "N5" },
    { kanji: "毎", onyomi: "マイ", kunyomi: "-", arti: "Setiap", kate: "Waktu" },
    { kanji: "休", onyomi: "キュウ", kunyomi: "やす・む", arti: "Istirahat / Libur", kate: "N5" },
    { kanji: "八", onyomi: "ハチ", kunyomi: "や・っつ・よう", arti: "Delapan", kate: "Angka" },
    { kanji: "読", onyomi: "ドク・トク", kunyomi: "よ・む", arti: "Baca", kate: "N5" },
    { kanji: "五", onyomi: "ゴ", kunyomi: "いつ・つ", arti: "Lima", kate: "Angka" },
    { kanji: "四", onyomi: "シ", kunyomi: "よ・つ・よん", arti: "Empat", kate: "Angka" },
    { kanji: "百", onyomi: "ヒャク", kunyomi: "-", arti: "Seratus", kate: "Angka" },
    { kanji: "円", onyomi: "エン", kunyomi: "まる・い", arti: "Yen / Lingkaran", kate: "Angka" },
    { kanji: "午", onyomi: "ゴ", kunyomi: "-", arti: "Siang / Tengah hari", kate: "Waktu" },
    { kanji: "七", onyomi: "シチ", kunyomi: "なな・つ・なの", arti: "Tujuh", kate: "Angka" },
    { kanji: "左", onyomi: "サ", kunyomi: "ひだり", arti: "Kiri", kate: "N5" },
    { kanji: "右", onyomi: "ウ・ユウ", kunyomi: "みぎ", arti: "Kanan", kate: "N5" },
    { kanji: "雨", onyomi: "ウ", kunyomi: "あめ・あま", arti: "Hujan", kate: "N5" },
    { kanji: "六", onyomi: "ロク", kunyomi: "む・っつ・むい", arti: "Enam", kate: "Angka" },
    { kanji: "九", onyomi: "キュウ・ク", kunyomi: "ここの・つ", arti: "Sembilan", kate: "Angka" },

    // Kanji N4
    { kanji: "事", onyomi: "ジ", kunyomi: "こと", arti: "Hal / Masalah / Urusan", kate: "N4" },
    { kanji: "会", onyomi: "カイ・エ", kunyomi: "あ・う", arti: "Pertemuan / Bertemu", kate: "N4" },
    { kanji: "自", onyomi: "ジ・シ", kunyomi: "みずか・ら", arti: "Diri sendiri", kate: "N4" },
    { kanji: "手", onyomi: "シュ", kunyomi: "て", arti: "Tangan", kate: "N4" },
    { kanji: "言", onyomi: "ゲン・ゴン", kunyomi: "い・う・こと", arti: "Mengatakan / Kata", kate: "N4" },
    { kanji: "者", onyomi: "シャ", kunyomi: "もの", arti: "Seseorang / Orang (pelaku)", kate: "N4" },
    { kanji: "同", onyomi: "ドウ", kunyomi: "おな・じ", arti: "Sama", kate: "N4" },
    { kanji: "方", onyomi: "ホウ", kunyomi: "かた・みち", arti: "Arah / Cara / Orang (sopan)", kate: "N4" },
    { kanji: "目", onyomi: "モク・ボク", kunyomi: "め", arti: "Mata", kate: "N4" },
    { kanji: "理", onyomi: "リ", kunyomi: "-", arti: "Logika / Alasan / Prinsip", kate: "N4" },
    { kanji: "力", onyomi: "リョク・リキ", kunyomi: "ちから", arti: "Kekuatan / Tenaga", kate: "N4" },
    { kanji: "場", onyomi: "ジョウ", kunyomi: "ば", arti: "Lokasi / Tempat", kate: "N4" },
    { kanji: "思", onyomi: "シ", kunyomi: "おも・う", arti: "Berpikir / Mengira", kate: "N4" },
    { kanji: "家", onyomi: "カ・ケ", kunyomi: "いえ・や", arti: "Rumah / Keluarga", kate: "N4" },
    { kanji: "動", onyomi: "ドウ", kunyomi: "うご・く・うご・かす", arti: "Bergerak", kate: "N4" },
    { kanji: "地", onyomi: "チ・ジ", kunyomi: "-", arti: "Tanah / Bumi / Wilayah", kate: "N4" },
    { kanji: "体", onyomi: "タイ・テイ", kunyomi: "からだ", arti: "Tubuh / Badan", kate: "N4" },
    { kanji: "作", onyomi: "サク・サ", kunyomi: "つく・る", arti: "Membuat", kate: "N4" },
    { kanji: "持", onyomi: "ジ", kunyomi: "も・つ", arti: "Memegang / Memiliki", kate: "N4" },
    { kanji: "明", onyomi: "メイ・ミョウ", kunyomi: "あ・かるい・あ・ける", arti: "Cerah / Terang", kate: "N4" },
    { kanji: "私", onyomi: "シ", kunyomi: "わたし・わたくし", arti: "Saya / Pribadi", kate: "N4" },
    { kanji: "発", onyomi: "ハツ・ホツ", kunyomi: "-", arti: "Keberangkatan / Memancarkan", kate: "N4" },
    { kanji: "心", onyomi: "シン", kunyomi: "こころ", arti: "Hati / Jantung / Pikiran", kate: "N4" },
    { kanji: "意", onyomi: "イ", kunyomi: "-", arti: "Ide / Maksud / Hati", kate: "N4" },
    { kanji: "度", onyomi: "ド・ト・タク", kunyomi: "たび", arti: "Derajat / Kali / Batas", kate: "N4" },
    { kanji: "知", onyomi: "チ", kunyomi: "し・る", arti: "Tahu / Mengetahui", kate: "N4" },
    { kanji: "立", onyomi: "リツ・リュウ", kunyomi: "た・つ・た・てる", arti: "Berdiri", kate: "N4" },
    { kanji: "通", onyomi: "ツウ・ツ", kunyomi: "とお・る・かよ・う", arti: "Melewati / Lalu lintas / Bolak-balik", kate: "N4" },
    { kanji: "不", onyomi: "フ・ブ", kunyomi: "-", arti: "Tidak / Negatif", kate: "N4" },
    { kanji: "員", onyomi: "イン", kunyomi: "-", arti: "Anggota / Karyawan", kate: "N4" },
    { kanji: "物", onyomi: "ブツ・モツ", kunyomi: "もの", arti: "Benda / Barang", kate: "N4" },
    { kanji: "的", onyomi: "テキ", kunyomi: "まと", arti: "Akhiran sifat (-nya / -al) / Sasaran", kate: "N4" },
    { kanji: "問", onyomi: "モン", kunyomi: "と・う・とん", arti: "Pertanyaan / Bertanya", kate: "N4" },
    { kanji: "用", onyomi: "ヨウ", kunyomi: "もち・いる", arti: "Menggunakan / Keperluan", kate: "N4" },
    { kanji: "新", onyomi: "シン", kunyomi: "あたら・しい・あら・た", arti: "Baru", kate: "N4" },
    { kanji: "田", onyomi: "デン", kunyomi: "た", arti: "Sawah / Ladang", kate: "N4" },
    { kanji: "代", onyomi: "ダイ・タイ", kunyomi: "か・わる・よ", arti: "Pengganti / Zaman / Biaya", kate: "N4" },
    { kanji: "世", onyomi: "セイ・セ", kunyomi: "よ", arti: "Dunia / Generasi / Zaman", kate: "N4" },
    { kanji: "死", onyomi: "シ", kunyomi: "し・ぬ", arti: "Kematian / Mati", kate: "N4" },
    { kanji: "開", onyomi: "カイ", kunyomi: "あ・ける・ひら・く", arti: "Membuka", kate: "N4" },
    { kanji: "社", onyomi: "シャ", kunyomi: "やしろ", arti: "Perusahaan / Kuil", kate: "N4" },
    { kanji: "無", onyomi: "ム・ブ", kunyomi: "な・い", arti: "Tidak ada / Ketiadaan", kate: "N4" },
    { kanji: "強", onyomi: "キョウ・ゴウ", kunyomi: "つよ・い・し・いる", arti: "Kuat", kate: "N4" },
    { kanji: "教", onyomi: "キョウ", kunyomi: "おし・える・おそ・わる", arti: "Mengajar / Memberitahu", kate: "N4" },
    { kanji: "野", onyomi: "ヤ", kunyomi: "の", arti: "Padang / Dataran", kate: "N4" },
    { kanji: "正", onyomi: "セイ・ショウ", kunyomi: "ただ・しい・まさ", arti: "Benar / Tepat", kate: "N4" },
    { kanji: "業", onyomi: "ギョウ・ゴウ", kunyomi: "わざ", arti: "Usaha / Bisnis / Pekerjaan", kate: "N4" },
    { kanji: "題", onyomi: "ダイ", kunyomi: "-", arti: "Topik / Judul / Soal", kate: "N4" },
    { kanji: "使", onyomi: "シ", kunyomi: "つか・う", arti: "Menggunakan / Memakai", kate: "N4" },
    { kanji: "考", onyomi: "コウ", kunyomi: "かんが・える", arti: "Mempertimbangkan / Berpikir", kate: "N4" },
    { kanji: "界", onyomi: "カイ", kunyomi: "-", arti: "Dunia / Batas", kate: "N4" },
    { kanji: "別", onyomi: "ベツ", kunyomi: "わか・れる", arti: "Memisahkan / Berbeda / Berpisah", kate: "N4" },
    { kanji: "元", onyomi: "ゲン・ガン", kunyomi: "もと", arti: "Asal / Awal / Sumber", kate: "N4" },
    { kanji: "以", onyomi: "イ", kunyomi: "もっ・て", arti: "Dengan / Sejak / Lebih dari", kate: "N4" },
    { kanji: "待", onyomi: "タイ", kunyomi: "ま・つ", arti: "Menunggu", kate: "N4" },
    { kanji: "安", onyomi: "アン", kunyomi: "やす・い", arti: "Aman / Tenang / Murah", kate: "N4" },
    { kanji: "近", onyomi: "キン", kunyomi: "ちか・い", arti: "Dekat", kate: "N4" },
    { kanji: "真", onyomi: "シン", kunyomi: "ま・こと", arti: "Benar / Sejati / Asli", kate: "N4" },
    { kanji: "少", onyomi: "ショウ", kunyomi: "すく・ない・すこ・し", arti: "Sedikit / Beberapa", kate: "N4" },
    { kanji: "切", onyomi: "セツ・サイ", kunyomi: "き・る・き・れる", arti: "Memotong / Terputus", kate: "N4" },
    { kanji: "主", onyomi: "シュ・ス", kunyomi: "ぬし・おも", arti: "Tuan / Utama / Pemilik", kate: "N4" },
    { kanji: "終", onyomi: "シュウ", kunyomi: "お・わる・お・える", arti: "Akhir / Selesai", kate: "N4" },
    { kanji: "楽", onyomi: "ラク・ガク", kunyomi: "たの・しい・たの・しむ", arti: "Nyaman / Menyenangkan / Musik", kate: "N4" },
    { kanji: "音", onyomi: "オン・イン", kunyomi: "おと・ね", arti: "Suara / Bunyi", kate: "N4" },
    { kanji: "道", onyomi: "ドウ・トウ", kunyomi: "みち", arti: "Jalan / Jalan raya", kate: "N4" },
    { kanji: "着", onyomi: "チャク", kunyomi: "き・る・つ・く", arti: "Tiba / Memakai (pakaian)", kate: "N4" },
    { kanji: "親", onyomi: "シン", kunyomi: "おや・した・しい", arti: "Orang tua / Akrab", kate: "N4" },
    { kanji: "始", onyomi: "シ", kunyomi: "はじ・める・はじ・まる", arti: "Memulai / Dimulai", kate: "N4" },
    { kanji: "多", onyomi: "タ", kunyomi: "おお・い", arti: "Banyak", kate: "N4" },
    { kanji: "早", onyomi: "ソウ・サッ", kunyomi: "はや・い", arti: "Cepat / Awal", kate: "N4" },
    { kanji: "仕", onyomi: "シ・ジ", kunyomi: "つか・える", arti: "Melayani / Bekerja (仕切る/仕事)", kate: "N4" },
    { kanji: "海", onyomi: "カイ", kunyomi: "うみ", arti: "Laut", kate: "N4" },
    { kanji: "悪", onyomi: "アク・オ", kunyomi: "わる・い", arti: "Buruk / Jahat", kate: "N4" },
    { kanji: "止", onyomi: "シ", kunyomi: "と・まる・と・める", arti: "Berhenti / Menghentikan", kate: "N4" },
    { kanji: "重", onyomi: "ジュウ・チョウ", kunyomi: "おも・い・かさ・ねる", arti: "Berat / Menumpuk", kate: "N4" },
    { kanji: "画", onyomi: "ガ・カク", kunyomi: "-", arti: "Gambar / Lukisan / Goresan", kate: "N4" },
    { kanji: "口", onyomi: "コウ・ク", kunyomi: "くち", arti: "Mulut / Pintu masuk", kate: "N4" },
    { kanji: "味", onyomi: "ミ", kunyomi: "あじ・あじ・わう", arti: "Rasa", kate: "N4" },
    { kanji: "空", onyomi: "クウ", kunyomi: "そら・あ・く・から", arti: "Langit / Kosong", kate: "N4" },
    { kanji: "身", onyomi: "シン", kunyomi: "み", arti: "Tubuh / Diri sendiri", kate: "N4" },
    { kanji: "運", onyomi: "ウン", kunyomi: "はこ・ぶ", arti: "Membawa / Mengangkut / Nasib", kate: "N4" },
    { kanji: "帰", onyomi: "キ", kunyomi: "かえ・る・かえ・す", arti: "Pulang", kate: "N4" },
    { kanji: "集", onyomi: "シュウ", kunyomi: "あつ・まる・あつ・める", arti: "Mengumpulkan / Berkumpul", kate: "N4" },
    { kanji: "急", onyomi: "キュウ", kunyomi: "いそ・ぐ", arti: "Cepat / Tergesa-gesa / Mendadak", kate: "N4" },
    { kanji: "足", onyomi: "ソク", kunyomi: "あし・た・りる", arti: "Kaki / Cukup / Menambah", kate: "N4" },
    { kanji: "売", onyomi: "バイ", kunyomi: "う・る・う・れる", arti: "Menjual", kate: "N4" },
    { kanji: "起", onyomi: "キ", kunyomi: "お・きる・お・こす", arti: "Bangun / Membangkitkan / Terjadi", kate: "N4" },
    { kanji: "夜", onyomi: "ヤ", kunyomi: "よ・る・よ", arti: "Malam", kate: "Waktu" },
    { kanji: "料", onyomi: "リョウ", kunyomi: "-", arti: "Biaya / Bahan / Masakan", kate: "N4" },
    { kanji: "特", onyomi: "トク", kunyomi: "-", arti: "Khusus / Istimewa", kate: "N4" },
    { kanji: "品", onyomi: "ヒン・ホン", kunyomi: "しな", arti: "Barang / Produk", kate: "N4" },
    { kanji: "計", onyomi: "ケイ", kunyomi: "はか・る", arti: "Menghitung / Mengukur / Rencana", kate: "N4" },
    { kanji: "店", onyomi: "テン", kunyomi: "みせ", arti: "Toko / Kedai", kate: "N4" },
    { kanji: "送", onyomi: "ソウ", kunyomi: "おく・る", arti: "Mengirim / Mengantar", kate: "N4" },
    { kanji: "族", onyomi: "ゾク", kunyomi: "-", arti: "Keluarga / Suku / Kelompok", kate: "N4" },
    { kanji: "文", onyomi: "ブン・モン", kunyomi: "ふみ", arti: "Kalimat / Tulisan / Sastra", kate: "N4" },
    { kanji: "院", onyomi: "イン", kunyomi: "-", arti: "Institusi / Gedung / Rumah sakit", kate: "N4" },
    { kanji: "朝", onyomi: "チョウ", kunyomi: "あさ", arti: "Pagi", kate: "Waktu" },
    { kanji: "転", onyomi: "テン", kunyomi: "ころ・がる・ころ・ぶ", arti: "Berputar / Berguling / Pindah", kate: "N4" },
    { kanji: "公", onyomi: "コウ・ク", kunyomi: "おおやけ", arti: "Umum / Publik", kate: "N4" },
    { kanji: "可", onyomi: "カ", kunyomi: "-", arti: "Dapat / Boleh / Layak", kate: "N4" },
    { kanji: "病", onyomi: "ビョウ・ヘイ", kunyomi: "や・む・やまい", arti: "Sakit / Penyakit", kate: "N4" },
    { kanji: "住", onyomi: "ジュウ", kunyomi: "す・む・す・まう", arti: "Tinggal / Menetap", kate: "N4" },
    { kanji: "屋", onyomi: "オク", kunyomi: "や", arti: "Atap / Toko / Ruangan", kate: "N4" },
    { kanji: "買", onyomi: "バイ", kunyomi: "か・う", arti: "Membeli", kate: "N4" },
    { kanji: "有", onyomi: "ユウ・ウ", kunyomi: "あ・る", arti: "Memiliki / Ada", kate: "N4" },
    { kanji: "試", onyomi: "シ", kunyomi: "こころ・みる・ため・す", arti: "Ujian / Mencoba", kate: "N4" },
    { kanji: "質", onyomi: "シツ・シチ・チ", kunyomi: "-", arti: "Kualitas / Zat / Sifat", kate: "N4" },
    { kanji: "医", onyomi: "イ", kunyomi: "-", arti: "Dokter / Kedokteran", kate: "N4" },
    { kanji: "映", onyomi: "エイ", kunyomi: "うつ・る・うつ・す・は・える", arti: "Memantulkan / Menayangkan", kate: "N4" },
    { kanji: "室", onyomi: "シツ", kunyomi: "むろ", arti: "Kamar / Ruangan", kate: "N4" },
    { kanji: "台", onyomi: "ダイ・タイ", kunyomi: "うてな", arti: "Tatakan / Meja / Satuan mesin", kate: "N4" },
    { kanji: "験", onyomi: "ケン・ゲン", kunyomi: "-", arti: "Ujian / Pengujian / Bukti", kate: "N4" },
    { kanji: "歌", onyomi: "カ", kunyomi: "うた・うた・う", arti: "Lagu / Bernyanyi", kate: "N4" },
    { kanji: "去", onyomi: "キョ・コ", kunyomi: "さ・る", arti: "Pergi / Berlalu / Lalu", kate: "N4" },
    { kanji: "風", onyomi: "フウ・フ", kunyomi: "かぜ・かざ", arti: "Angin / Gaya / Suasana", kate: "N4" },
    { kanji: "歩", onyomi: "ホ・ブ・フ", kunyomi: "ある・く・あゆ・む", arti: "Berjalan", kate: "N4" },
    { kanji: "広", onyomi: "コウ", kunyomi: "ひろ・い・ひろ・がる", arti: "Luas / Lebar", kate: "N4" },
    { kanji: "週", onyomi: "シュウ", kunyomi: "-", arti: "Minggu / Pekan", kate: "Waktu" },
    { kanji: "写", onyomi: "シャ", kunyomi: "うつ・す・うつ・る", arti: "Menyalin / Memotret", kate: "N4" },
    { kanji: "花", onyomi: "カ・ケ", kunyomi: "はな", arti: "Bunga", kate: "N4" },
    { kanji: "黒", onyomi: "コク", kunyomi: "くろ・くろ・い", arti: "Hitam", kate: "N4" },
    { kanji: "答", onyomi: "トウ", kunyomi: "こた・える・こた・え", arti: "Jawaban / Solusi", kate: "N4" },
    { kanji: "赤", onyomi: "セキ・シャク", kunyomi: "あか・あか・い", arti: "Merah", kate: "N4" },
    { kanji: "色", onyomi: "ショク・シキ", kunyomi: "いろ", arti: "Warna", kate: "N4" },
    { kanji: "町", onyomi: "チョウ", kunyomi: "まち", arti: "Kota kecil / Blok kota", kate: "N4" },
    { kanji: "銀", onyomi: "ギン", kunyomi: "-", arti: "Perak / Bank (銀行)", kate: "N4" },
    { kanji: "工", onyomi: "コウ・ク", kunyomi: "-", arti: "Kerajinan / Konstruksi / Industri", kate: "N4" },
    { kanji: "字", onyomi: "ジ", kunyomi: "あざ", arti: "Huruf / Karakter / Kanji", kate: "N4" },
    { kanji: "飲", onyomi: "イン", kunyomi: "の・む", arti: "Minum", kate: "N4" },
    { kanji: "注", onyomi: "チュウ", kunyomi: "そそ・ぐ・つ・ぐ", arti: "Menuangkan / Memperhatikan", kate: "N4" },
    { kanji: "走", onyomi: "ソウ", kunyomi: "はし・る", arti: "Berlari", kate: "N4" },
    { kanji: "京", onyomi: "キョウ・ケイ・キン", kunyomi: "みやこ", arti: "Ibu kota", kate: "N4" },
    { kanji: "古", onyomi: "コ", kunyomi: "ふる・い", arti: "Tua / Kuno / Lama", kate: "N4" },
    { kanji: "英", onyomi: "エイ", kunyomi: "-", arti: "Bahasa Inggris / Unggul", kate: "N4" },
    { kanji: "習", onyomi: "シュウ", kunyomi: "なら・う", arti: "Belajar / Berlatih", kate: "N4" },
    { kanji: "兄", onyomi: "ケイ・キョウ", kunyomi: "あに", arti: "Kakak laki-laki", kate: "N4" },
    { kanji: "服", onyomi: "フク", kunyomi: "-", arti: "Pakaian", kate: "N4" },
    { kanji: "建", onyomi: "ケン・コン", kunyomi: "た・てる・た・つ", arti: "Membangun", kate: "N4" },
    { kanji: "青", onyomi: "セイ・ショウ", kunyomi: "あお・あお・い", arti: "Biru / Hijau muda", kate: "N4" },
    { kanji: "研", onyomi: "ケン", kunyomi: "と・ぐ", arti: "Mengasah / Meneliti", kate: "N4" },
    { kanji: "紙", onyomi: "シ", kunyomi: "かみ", arti: "Kertas", kate: "N4" },
    { kanji: "究", onyomi: "キュウ", kunyomi: "きわ・める", arti: "Penelitian / Mendalami", kate: "N4" },
    { kanji: "春", onyomi: "シュン", kunyomi: "はる", arti: "Musim semi", kate: "Waktu" },
    { kanji: "図", onyomi: "ズ・ト", kunyomi: "はか・る", arti: "Peta / Gambar / Diagram", kate: "N4" },
    { kanji: "旅", onyomi: "リョ", kunyomi: "たび", arti: "Perjalanan / Wisata", kate: "N4" },
    { kanji: "肉", onyomi: "ニク", kunyomi: "-", arti: "Daging", kate: "N4" },
    { kanji: "夏", onyomi: "カ・ゲ・ヤ", kunyomi: "なつ", arti: "Musim panas", kate: "Waktu" },
    { kanji: "弟", onyomi: "テイ・ダイ・デ", kunyomi: "おとうと", arti: "Adik laki-laki", kate: "N4" },
    { kanji: "犬", onyomi: "ケン", kunyomi: "いぬ", arti: "Anjing", kate: "N4" },
    { kanji: "飯", onyomi: "ハン", kunyomi: "めし", arti: "Nasi / Makanan", kate: "N4" },
    { kanji: "館", onyomi: "カン", kunyomi: "やかた", arti: "Gedung / Bangunan besar", kate: "N4" },
    { kanji: "貸", onyomi: "タイ", kunyomi: "か・す", arti: "Meminjamkan", kate: "N4" },
    { kanji: "堂", onyomi: "ドウ", kunyomi: "-", arti: "Aula / Ruang publik", kate: "N4" },
    { kanji: "借", onyomi: "シャク", kunyomi: "か・りる", arti: "Meminjam", kate: "N4" },
    { kanji: "秋", onyomi: "シュウ", kunyomi: "あき", arti: "Musim gugur", kate: "Waktu" },
    { kanji: "姉", onyomi: "シ", kunyomi: "あね", arti: "Kakak perempuan", kate: "N4" },
    { kanji: "曜", onyomi: "ヨウ", kunyomi: "-", arti: "Hari (dalam sepekan)", kate: "Waktu" },
    { kanji: "鳥", onyomi: "チョウ", kunyomi: "とり", arti: "Burung", kate: "N4" },
    { kanji: "夕", onyomi: "セキ", kunyomi: "ゆう", arti: "Senja / Sore / Malam", kate: "Waktu" },
    { kanji: "茶", onyomi: "チャ・サ", kunyomi: "-", arti: "Teh", kate: "N4" },
    { kanji: "魚", onyomi: "ギョ", kunyomi: "さかな・うお", arti: "Ikan", kate: "N4" },
    { kanji: "妹", onyomi: "マイ", kunyomi: "いもうと", arti: "Adik perempuan", kate: "N4" },
    { kanji: "勉", onyomi: "ベン", kunyomi: "つと・める", arti: "Berusaha / Belajar (勉強)", kate: "N4" },
    { kanji: "洋", onyomi: "ヨウ", kunyomi: "-", arti: "Lautan / Gaya Barat", kate: "N4" },
    { kanji: "昼", onyomi: "チュウ", kunyomi: "ひる", arti: "Siang hari", kate: "Waktu" },
    { kanji: "牛", onyomi: "ギュウ", kunyomi: "うし", arti: "Sapi", kate: "N4" },
    { kanji: "冬", onyomi: "トウ", kunyomi: "ふゆ", arti: "Musim dingin", kate: "Waktu" },
    { kanji: "駅", onyomi: "エキ", kunyomi: "-", arti: "Stasiun", kate: "N4" },
    { kanji: "漢", onyomi: "カン", kunyomi: "-", arti: "Tiongkok / Kanji (漢字)", kate: "N4" }
];

let kjState = {
    selectedCats: ['all'],
    filteredList: [...kanjiData],
    cardIndex: 0,
    page: 1,
    reverse: false,
    spoiler: true,
    looping: false,
    kotoba: true,
    hideJP: false,
    hideID: true,
    hideBaca: false,
    peekedCells: {},
    revealedCardReading: false,
    revealedTableReading: {},
    timerId: null,
    sortAsc: true
};

function kjInitKanji() {
    kjUpdateFilter();
}

function kjResetFilter() {
    kjState.selectedCats = ['all'];
    document.querySelectorAll('#kjCatBar .fn-cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('#kjCatBar .fn-cat-btn[data-cat="all"]')?.classList.add('active');
    kjUpdateFilter();
}

function kjNextCat() {
    const btns = Array.from(document.querySelectorAll('#kjCatBar .fn-cat-btn[data-cat]'));
    const activeIdx = btns.findIndex(b => b.classList.contains('active'));
    const nextBtn = btns[(activeIdx + 1) % btns.length];
    if (nextBtn) kjSelectCat(nextBtn.dataset.cat, nextBtn);
}

function kjSelectCat(cat, btn) {
    const isMulti = document.getElementById('kjMultiCat')?.checked;
    const allBtns = document.querySelectorAll('#kjCatBar .fn-cat-btn[data-cat]');

    if (!isMulti || cat === 'all') {
        kjState.selectedCats = [cat];
        allBtns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    } else {
        kjState.selectedCats = kjState.selectedCats.filter(c => c !== 'all');
        document.querySelector('#kjCatBar .fn-cat-btn[data-cat="all"]')?.classList.remove('active');

        if (kjState.selectedCats.includes(cat)) {
            kjState.selectedCats = kjState.selectedCats.filter(c => c !== cat);
            btn.classList.remove('active');
        } else {
            kjState.selectedCats.push(cat);
            btn.classList.add('active');
        }

        if (kjState.selectedCats.length === 0) {
            kjState.selectedCats = ['all'];
            document.querySelector('#kjCatBar .fn-cat-btn[data-cat="all"]')?.classList.add('active');
        }
    }
    kjUpdateFilter();
}

function kjUpdateFilter() {
    const searchVal = document.getElementById('kjSearchInput')?.value.toLowerCase() || '';
    kjState.filteredList = kanjiData.filter(item => {
        const matchCat = kjState.selectedCats.includes('all') || kjState.selectedCats.includes(item.kate);
        const matchSearch = item.kanji.toLowerCase().includes(searchVal) ||
                            item.onyomi.toLowerCase().includes(searchVal) ||
                            item.kunyomi.toLowerCase().includes(searchVal) ||
                            item.arti.toLowerCase().includes(searchVal);
        return matchCat && matchSearch;
    });

    kjState.cardIndex = 0;
    kjState.page = 1;
    kjState.peekedCells = {};
    kjState.revealedCardReading = false;
    kjState.revealedTableReading = {};
    kjRenderStage();
    kjRenderTable();
}

function kjFormatReading(item) {
    return `Kun: ${item.kunyomi} • On: ${item.onyomi}`;
}

function kjToggleCardReading() {
    kjState.revealedCardReading = !kjState.revealedCardReading;
    kjRenderStage();
}

function kjRenderStage() {
    const mainWord = document.getElementById('kjMainWord');
    const subMeaning = document.getElementById('kjSubMeaning');
    const hideBaca = document.getElementById('kjHideBacaChk')?.checked;
    const mode = document.querySelector('input[name="kjMode"]:checked')?.value || 'review';

    if (!mainWord || kjState.filteredList.length === 0) {
        if (mainWord) mainWord.textContent = "Tidak ada data";
        if (subMeaning) subMeaning.textContent = "";
        return;
    }

    const item = kjState.filteredList[kjState.cardIndex];
    const showReading = !hideBaca || kjState.revealedCardReading;
    const readingText = kjFormatReading(item);
    const readingHtml = showReading
        ? `<span class="kj-reading-badge" onclick="kjToggleCardReading()" title="Klik untuk sembunyikan/tampilkan cara baca">(${readingText})</span>`
        : `<span class="kj-reading-hint" onclick="kjToggleCardReading()" title="Klik untuk membuka Kunyomi & Onyomi">[Klik kanji/bacaan untuk buka On/Kun]</span>`;

    if (!kjState.reverse) {
        mainWord.innerHTML = `<span class="kj-clickable-char" onclick="kjToggleCardReading()" title="Klik untuk melihat Kunyomi & Onyomi">${item.kanji}</span> ${readingHtml}`;
        subMeaning.textContent = item.arti;
    } else {
        mainWord.innerHTML = `${item.arti} ${readingHtml}`;
        subMeaning.innerHTML = `<span class="kj-clickable-char" onclick="kjToggleCardReading()" title="Klik untuk melihat Kunyomi & Onyomi">${item.kanji}</span>`;
    }

    const quizArea = document.getElementById('kjQuizArea');
    const essayArea = document.getElementById('kjEssayArea');
    quizArea.style.display = 'none';
    essayArea.style.display = 'none';

    if (mode === 'review') {
        subMeaning.style.visibility = 'visible';
    } else if (mode === 'quiz') {
        subMeaning.style.visibility = 'hidden';
        quizArea.style.display = 'flex';
        kjBuildQuizOptions(item);
    } else if (mode === 'essay') {
        subMeaning.style.visibility = 'hidden';
        essayArea.style.display = 'flex';
        document.getElementById('kjEssayInput').value = '';
        document.getElementById('kjEssayFeedback').textContent = '';
    }
}

function kjSwitchMode() {
    kjRenderStage();
}

function kjBuildQuizOptions(correctItem) {
    const quizArea = document.getElementById('kjQuizArea');
    let choices = [correctItem];
    let pool = kanjiData.filter(v => v.arti !== correctItem.arti);
    pool.sort(() => Math.random() - 0.5);
    choices.push(...pool.slice(0, 3));
    choices.sort(() => Math.random() - 0.5);

    quizArea.innerHTML = choices.map(c => {
        const label = !kjState.reverse ? c.arti : `${c.kanji} (${c.kunyomi} / ${c.onyomi})`;
        const isCorrect = c.arti === correctItem.arti;
        return `<button class="fn-quiz-opt" onclick="kjCheckQuiz(this, ${isCorrect})">${label}</button>`;
    }).join('');
}

function kjCheckQuiz(btn, isCorrect) {
    if (isCorrect) {
        btn.style.background = "#16a34a";
        btn.style.borderColor = "#16a34a";
        document.getElementById('kjSubMeaning').style.visibility = 'visible';
    } else {
        btn.style.background = "#dc2626";
        btn.style.borderColor = "#dc2626";
    }
}

function kjCheckEssay() {
    const item = kjState.filteredList[kjState.cardIndex];
    const input = document.getElementById('kjEssayInput').value.trim().toLowerCase();
    const target = (!kjState.reverse ? item.arti : `${item.kunyomi} ${item.onyomi}`).toLowerCase();
    const fb = document.getElementById('kjEssayFeedback');

    if (target.includes(input) && input.length > 0) {
        fb.textContent = "Benar! 🎉";
        fb.style.color = "#4ade80";
        document.getElementById('kjSubMeaning').style.visibility = 'visible';
    } else {
        fb.textContent = `Jawaban: ${!kjState.reverse ? item.arti : kjFormatReading(item)}`;
        fb.style.color = "#f87171";
    }
}

function kjNextCard() {
    if (kjState.filteredList.length === 0) return;
    kjState.revealedCardReading = false;
    const isRandom = document.getElementById('kjRandomSelect')?.checked;
    if (isRandom) {
        kjState.cardIndex = Math.floor(Math.random() * kjState.filteredList.length);
    } else {
        if (kjState.cardIndex + 1 >= kjState.filteredList.length && !kjState.looping) {
            kjState.cardIndex = 0;
        } else {
            kjState.cardIndex = (kjState.cardIndex + 1) % kjState.filteredList.length;
        }
    }
    kjRenderStage();
}

function kjToggleSetting(key) {
    kjState[key] = !kjState[key];
    const labels = {
        reverse: `Reverse: ${kjState.reverse ? 'ON' : 'OFF'}`,
        spoiler: `Spoiler: ${kjState.spoiler ? 'ON' : 'OFF'}`,
        looping: `Looping: ${kjState.looping ? 'ON' : 'OFF'}`,
        kotoba: `Kotoba: ${kjState.kotoba ? 'ON' : 'OFF'}`
    };
    const btnId = 'btnKj' + key.charAt(0).toUpperCase() + key.slice(1);
    const btn = document.getElementById(btnId);
    if (btn) btn.textContent = labels[key];

    if (key === 'spoiler') {
        kjState.hideID = kjState.spoiler;
        kjState.peekedCells = {};
        document.getElementById('btnKjHideID').textContent = kjState.hideID ? 'Unhide ID' : 'Hide ID';
        kjRenderTable();
    }
    if (key === 'kotoba') {
        kjState.hideJP = !kjState.kotoba;
        kjState.peekedCells = {};
        document.getElementById('btnKjHideJP').textContent = kjState.hideJP ? 'Unhide JP' : 'Hide JP';
        kjRenderTable();
    }
    if (key === 'reverse') kjRenderStage();
}

function kjToggleCol(col) {
    if (col === 'jp') {
        kjState.hideJP = !kjState.hideJP;
        document.getElementById('btnKjHideJP').textContent = kjState.hideJP ? 'Unhide JP' : 'Hide JP';
    } else if (col === 'id') {
        kjState.hideID = !kjState.hideID;
        document.getElementById('btnKjHideID').textContent = kjState.hideID ? 'Unhide ID' : 'Hide ID';
    } else if (col === 'baca') {
        kjState.hideBaca = !kjState.hideBaca;
        document.getElementById('btnKjHideBacaCol').textContent = kjState.hideBaca ? 'Unhide Baca' : 'Hide Baca';
    }
    kjState.peekedCells = {};
    kjState.revealedTableReading = {};
    kjRenderTable();
}

function kjPeekCell(key) {
    kjState.peekedCells[key] = true;
    kjRenderTable();
}

function kjToggleTableReading(gIdx) {
    kjState.revealedTableReading[gIdx] = !kjState.revealedTableReading[gIdx];
    kjRenderTable();
}

function kjShuffleTable() {
    kjState.filteredList.sort(() => Math.random() - 0.5);
    kjResetAndRenderTable();
}

function kjSortTable(col) {
    kjState.sortAsc = !kjState.sortAsc;
    kjState.filteredList.sort((a, b) => {
        const valA = col === 'jp' ? `${a.kunyomi} ${a.onyomi}` : a.arti;
        const valB = col === 'jp' ? `${b.kunyomi} ${b.onyomi}` : b.arti;
        return kjState.sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
    kjRenderTable();
}

function kjResetAndRenderTable() {
    kjUpdateFilter();
}

function kjChangePage(step) {
    const perPage = parseInt(document.getElementById('kjWordsPerPage')?.value || 10);
    const totalPages = Math.ceil(kjState.filteredList.length / perPage) || 1;
    kjState.page = kjState.page + step > totalPages ? 1 : (kjState.page + step < 1 ? totalPages : kjState.page + step);
    kjRenderTable();
}

function kjJumpPage(val) {
    const perPage = parseInt(document.getElementById('kjWordsPerPage')?.value || 10);
    const totalPages = Math.ceil(kjState.filteredList.length / perPage) || 1;
    let p = parseInt(val) || 1;
    if (p < 1) p = 1;
    if (p > totalPages) p = totalPages;
    kjState.page = p;
    kjRenderTable();
}

function kjRenderTable() {
    const tbody = document.getElementById('kanji-tbody');
    if (!tbody) return;

    const perPage = parseInt(document.getElementById('kjWordsPerPage')?.value || 10);
    const totalPages = Math.ceil(kjState.filteredList.length / perPage) || 1;
    if (kjState.page > totalPages) kjState.page = totalPages;

    const start = (kjState.page - 1) * perPage;
    const paged = kjState.filteredList.slice(start, start + perPage);

    if (paged.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="padding:20px; color:var(--text-muted);">Tidak ada kanji ditemukan.</td></tr>`;
    } else {
        tbody.innerHTML = paged.map((item, idx) => {
            const gIdx = start + idx;
            const showReading = !kjState.hideBaca || kjState.revealedTableReading[gIdx];
            const bacaSub = showReading
                ? ` <div class="kj-table-baca" onclick="kjToggleTableReading(${gIdx})" title="Klik untuk sembunyikan/buka cara baca">Kun: ${item.kunyomi} | On: ${item.onyomi}</div>`
                : ` <button class="kj-baca-pill" onclick="kjToggleTableReading(${gIdx})">Buka Kun / On</button>`;

            let jpCell = '';
            if (kjState.hideJP && !kjState.peekedCells[`jp-${gIdx}`]) {
                jpCell = `<button class="fn-peek-box" onclick="kjPeekCell('jp-${gIdx}')" title="Lihat"><i class="fa-solid fa-window-maximize"></i></button>`;
            } else {
                jpCell = `<span class="jp-text kj-clickable-char" onclick="kjToggleTableReading(${gIdx})" title="Klik untuk membuka Kunyomi & Onyomi">${item.kanji}</span>${bacaSub}`;
            }

            let idCell = '';
            if (kjState.hideID && !kjState.peekedCells[`id-${gIdx}`]) {
                idCell = `<button class="fn-peek-box" onclick="kjPeekCell('id-${gIdx}')" title="Lihat Arti"><i class="fa-solid fa-window-maximize"></i></button>`;
            } else {
                idCell = `<span>${item.arti}</span>`;
            }

            return `
                <tr>
                    <td style="color: var(--text-muted);">${gIdx + 1}</td>
                    <td>${jpCell}</td>
                    <td>${idCell}</td>
                </tr>
            `;
        }).join('');
    }

    const pageInput = document.getElementById('kjPageInput');
    const totalSpan = document.getElementById('kjTotalPages');
    if (pageInput) pageInput.value = kjState.page;
    if (totalSpan) totalSpan.textContent = totalPages;

    const pageNums = document.getElementById('kjPageNumbers');
    if (pageNums) {
        let html = '';
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="fn-page-btn ${i === kjState.page ? 'active' : ''}" onclick="kjJumpPage(${i})">${i}</button>`;
        }
        pageNums.innerHTML = html;
    }
}