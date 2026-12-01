// ==========================================
// DATA & LOGIKA KOSAKATA
// ==========================================

const vocabData = [
    // Salam
    // 1. Salam Waktu & Keseharian + 2–9 Ungkapan Salam
    { kanji: "おはようございます", hiragana: "おはようございます", arti: "Selamat pagi (sopan)", kate: "Salam" },
    { kanji: "おはよう", hiragana: "おはよう", arti: "Pagi", kate: "Salam" },
    { kanji: "こんにちは", hiragana: "こんにちは", arti: "Selamat siang", kate: "Salam" },
    { kanji: "こんばんは", hiragana: "こんばんは", arti: "Selamat malam", kate: "Salam" },
    { kanji: "おやすみなさい", hiragana: "おやすみなさい", arti: "Selamat tidur", kate: "Salam" },
    { kanji: "おやすみ", hiragana: "おやすみ", arti: "Selamat tidur (akrab)", kate: "Salam" },
    { kanji: "さようなら", hiragana: "さようなら", arti: "Selamat tinggal", kate: "Salam" },
    { kanji: "またね", hiragana: "またね", arti: "Sampai jumpa", kate: "Salam" },
    { kanji: "またあした", hiragana: "またあした", arti: "Sampai besok", kate: "Salam" },
    { kanji: "またあとで", hiragana: "またあとで", arti: "Sampai nanti", kate: "Salam" },
    { kanji: "じゃあ、また", hiragana: "じゃあ、また", arti: "Kalau begitu, sampai jumpa", kate: "Salam" },
    { kanji: "いってきます", hiragana: "いってきます", arti: "Saya berangkat", kate: "Salam" },
    { kanji: "いってらっしゃい", hiragana: "いってらっしゃい", arti: "Hati-hati di jalan", kate: "Salam" },
    { kanji: "ただいま", hiragana: "ただいま", arti: "Saya pulang", kate: "Salam" },
    { kanji: "おかえりなさい", hiragana: "おかえりなさい", arti: "Selamat datang kembali", kate: "Salam" },
    { kanji: "はじめまして", hiragana: "はじめまして", arti: "Salam kenal", kate: "Salam" },
    { kanji: "よろしくお願いします", hiragana: "よろしくおねがいします", arti: "Mohon bantuannya / Mohon kerja samanya", kate: "Salam" },
    { kanji: "どうぞよろしく", hiragana: "どうぞよろしく", arti: "Senang berkenalan", kate: "Salam" },
    { kanji: "お元気ですか", hiragana: "おげんきですか", arti: "Apa kabar?", kate: "Salam" },
    { kanji: "元気です", hiragana: "げんきです", arti: "Saya sehat", kate: "Salam" },
    { kanji: "お久しぶりです", hiragana: "おひさしぶりです", arti: "Lama tidak bertemu", kate: "Salam" },
    { kanji: "久しぶり", hiragana: "ひさしぶり", arti: "Lama tidak bertemu (akrab)", kate: "Salam" },
    { kanji: "お変わりありませんか", hiragana: "おかわりありませんか", arti: "Apa kabar?", kate: "Salam" },
    { kanji: "お疲れ様です", hiragana: "おつかれさまです", arti: "Terima kasih atas kerja kerasnya", kate: "Salam" },
    { kanji: "ご苦労様です", hiragana: "ごくろうさまです", arti: "Terima kasih atas kerja kerasnya", kate: "Salam" },
    { kanji: "失礼します", hiragana: "しつれいします", arti: "Permisi", kate: "Salam" },
    { kanji: "失礼しました", hiragana: "しつれいしました", arti: "Maaf atas kelancangan saya", kate: "Salam" },
    { kanji: "お先に失礼します", hiragana: "おさきにしつれいします", arti: "Permisi, saya pulang duluan", kate: "Salam" },
    { kanji: "お待たせしました", hiragana: "おまたせしました", arti: "Maaf sudah membuat menunggu", kate: "Salam" },
    { kanji: "お待ちください", hiragana: "おまちください", arti: "Mohon tunggu", kate: "Salam" },
    { kanji: "ありがとう", hiragana: "ありがとう", arti: "Terima kasih", kate: "Salam" },
    { kanji: "ありがとうございます", hiragana: "ありがとうございます", arti: "Terima kasih (sopan)", kate: "Salam" },
    { kanji: "どうもありがとうございます", hiragana: "どうもありがとうございます", arti: "Terima kasih banyak", kate: "Salam" },
    { kanji: "どういたしまして", hiragana: "どういたしまして", arti: "Sama-sama", kate: "Salam" },
    { kanji: "すみません", hiragana: "すみません", arti: "Permisi / maaf", kate: "Salam" },
    { kanji: "ごめんなさい", hiragana: "ごめんなさい", arti: "Maaf", kate: "Salam" },
    { kanji: "ごめん", hiragana: "ごめん", arti: "Maaf (akrab)", kate: "Salam" },
    { kanji: "申し訳ありません", hiragana: "もうしわけありません", arti: "Saya mohon maaf", kate: "Salam" },
    { kanji: "申し訳ございません", hiragana: "もうしわけございません", arti: "Mohon maaf (sangat sopan)", kate: "Salam" },
    { kanji: "大丈夫です", hiragana: "だいじょうぶです", arti: "Tidak apa-apa", kate: "Salam" },
    { kanji: "気にしないでください", hiragana: "きにしないでください", arti: "Jangan khawatir", kate: "Salam" },
    { kanji: "こちらこそ", hiragana: "こちらこそ", arti: "Saya juga / justru saya", kate: "Salam" },
    { kanji: "助かりました", hiragana: "たすかりました", arti: "Anda sangat membantu", kate: "Salam" },
    { kanji: "お世話になりました", hiragana: "おせわになりました", arti: "Terima kasih atas bantuannya", kate: "Salam" },
    { kanji: "いただきます", hiragana: "いただきます", arti: "Ungkapan sebelum makan", kate: "Salam" },
    { kanji: "ごちそうさまでした", hiragana: "ごちそうさまでした", arti: "Terima kasih atas makanannya", kate: "Salam" },
    { kanji: "おいしいです", hiragana: "おいしいです", arti: "Enak", kate: "Salam" },
    { kanji: "おいしかったです", hiragana: "おいしかったです", arti: "Tadi enak", kate: "Salam" },
    { kanji: "どうぞ召し上がってください", hiragana: "どうぞめしあがってください", arti: "Silakan dimakan", kate: "Salam" },
    { kanji: "何を食べますか", hiragana: "なにをたべますか", arti: "Mau makan apa?", kate: "Salam" },
    { kanji: "お疲れ様でした", hiragana: "おつかれさまでした", arti: "Terima kasih atas pekerjaan hari ini", kate: "Salam" },
    { kanji: "行ってまいります", hiragana: "いってまいります", arti: "Saya berangkat (sopan)", kate: "Salam" },
    { kanji: "承知しました", hiragana: "しょうちしました", arti: "Baik, saya mengerti", kate: "Salam" },
    { kanji: "かしこまりました", hiragana: "かしこまりました", arti: "Baik, saya laksanakan", kate: "Salam" },
    { kanji: "少々お待ちください", hiragana: "しょうしょうおまちください", arti: "Mohon tunggu sebentar", kate: "Salam" },
    { kanji: "よろしくお願いいたします", hiragana: "よろしくおねがいいたします", arti: "Mohon kerja samanya (lebih formal)", kate: "Salam" },
    { kanji: "はい", hiragana: "はい", arti: "Ya", kate: "Salam" },
    { kanji: "いいえ", hiragana: "いいえ", arti: "Tidak", kate: "Salam" },
    { kanji: "そうです", hiragana: "そうです", arti: "Betul", kate: "Salam" },
    { kanji: "そうですね", hiragana: "そうですね", arti: "Benar juga", kate: "Salam" },
    { kanji: "なるほど", hiragana: "なるほど", arti: "Oh, begitu", kate: "Salam" },
    { kanji: "そうですか", hiragana: "そうですか", arti: "Oh, begitu ya", kate: "Salam" },
    { kanji: "本当ですか", hiragana: "ほんとうですか", arti: "Benarkah?", kate: "Salam" },
    { kanji: "もちろん", hiragana: "もちろん", arti: "Tentu saja", kate: "Salam" },
    { kanji: "たぶん", hiragana: "たぶん", arti: "Mungkin", kate: "Salam" },
    { kanji: "ちょっと待ってください", hiragana: "ちょっとまってください", arti: "Tunggu sebentar", kate: "Salam" },
    { kanji: "わかりました", hiragana: "わかりました", arti: "Saya mengerti", kate: "Salam" },
    { kanji: "わかりません", hiragana: "わかりません", arti: "Saya tidak mengerti", kate: "Salam" },
    { kanji: "もう一度お願いします", hiragana: "もういちどおねがいします", arti: "Sekali lagi, tolong", kate: "Salam" },
    { kanji: "ゆっくり話してください", hiragana: "ゆっくりはなしてください", arti: "Tolong bicara pelan-pelan", kate: "Salam" },
    { kanji: "何ですか", hiragana: "なんですか", arti: "Apa?", kate: "Salam" },
    { kanji: "お大事に", hiragana: "おだいじに", arti: "Semoga lekas sembuh", kate: "Salam" },
    { kanji: "気をつけて", hiragana: "きをつけて", arti: "Hati-hati", kate: "Salam" },
    { kanji: "気をつけてください", hiragana: "きをつけてください", arti: "Tolong berhati-hati", kate: "Salam" },
    { kanji: "頑張ってください", hiragana: "がんばってください", arti: "Semangat", kate: "Salam" },
    { kanji: "頑張りましょう", hiragana: "がんばりましょう", arti: "Mari berusaha", kate: "Salam" },
    { kanji: "無理しないでください", hiragana: "むりしないでください", arti: "Jangan memaksakan diri", kate: "Salam" },
    { kanji: "楽しんでください", hiragana: "たのしんでください", arti: "Selamat menikmati", kate: "Salam" },
    { kanji: "よい一日を", hiragana: "よい一日を", arti: "Semoga harimu menyenangkan", kate: "Salam" },
    { kanji: "おめでとうございます", hiragana: "おめでとうございます", arti: "Selamat", kate: "Salam" },
    { kanji: "誕生日おめでとう", hiragana: "たんじょうびおめでとう", arti: "Selamat ulang tahun", kate: "Salam" },
    { kanji: "お邪魔します", hiragana: "おじゃまします", arti: "Permisi, saya masuk", kate: "Salam" },
    { kanji: "お邪魔しました", hiragana: "おじゃましました", arti: "Terima kasih sudah menerima saya", kate: "Salam" },
    { kanji: "どうぞお入りください", hiragana: "どうぞおはいりください", arti: "Silakan masuk", kate: "Salam" },
    { kanji: "いらっしゃいませ", hiragana: "いらっしゃいませ", arti: "Selamat datang (toko/restoran)", kate: "Salam" },
    { kanji: "ようこそ", hiragana: "ようこそ", arti: "Selamat datang", kate: "Salam" },
    { kanji: "お待ちしていました", hiragana: "おまちしていました", arti: "Kami sudah menunggu", kate: "Salam" },
    { kanji: "お気をつけてお帰りください", hiragana: "おきをつけておかえりください", arti: "Hati-hati saat pulang", kate: "Salam" },
    { kanji: "どうぞ", hiragana: "どうぞ", arti: "Silakan", kate: "Salam" },
    { kanji: "どうぞこちらへ", hiragana: "どうぞこちらへ", arti: "Silakan ke sini", kate: "Salam" },
    { kanji: "お願いします", hiragana: "おねがいします", arti: "Tolong", kate: "Salam" },
    { kanji: "いいですよ", hiragana: "いいですよ", arti: "Boleh", kate: "Salam" },
    { kanji: "だめです", hiragana: "だめです", arti: "Tidak boleh", kate: "Salam" },
    { kanji: "残念です", hiragana: "ざんねんです", arti: "Sayang sekali", kate: "Salam" },
    { kanji: "よかったです", hiragana: "よかったです", arti: "Syukurlah", kate: "Salam" },
    { kanji: "おめでとう", hiragana: "おめでとう", arti: "Selamat", kate: "Salam" },
    { kanji: "また会いましょう", hiragana: "またあいましょう", arti: "Mari bertemu lagi", kate: "Salam" },
    { kanji: "お元気で", hiragana: "おげんきで", arti: "Jaga kesehatan", kate: "Salam" },
    { kanji: "お世話になります", hiragana: "おせわになります", arti: "Mohon bantuannya", kate: "Salam" },
    { kanji: "どうぞよろしくお願いします", hiragana: "どうぞよろしくおねがいします", arti: "Mohon kerja samanya", kate: "Salam" },
    { kanji: "では、また", hiragana: "では、また", arti: "Kalau begitu, sampai jumpa", kate: "Salam" },

    // Kata Kerja (Bentuk Kamus / Jisho-kei)
    { kanji: "食べる", hiragana: "たべる", arti: "Makan", kate: "Kerja" },
    { kanji: "飲む", hiragana: "のむ", arti: "Minum", kate: "Kerja" },
    { kanji: "行く", hiragana: "いく", arti: "Pergi", kate: "Kerja" },
    { kanji: "来る", hiragana: "くる", arti: "Datang", kate: "Kerja" },
    { kanji: "帰る", hiragana: "かえる", arti: "Pulang", kate: "Kerja" },
    { kanji: "見る", hiragana: "みる", arti: "Melihat / Menonton", kate: "Kerja" },
    { kanji: "聞く", hiragana: "きく", arti: "Mendengar / Bertanya", kate: "Kerja" },
    { kanji: "読む", hiragana: "よむ", arti: "Membaca", kate: "Kerja" },
    { kanji: "書く", hiragana: "かく", arti: "Menulis", kate: "Kerja" },
    { kanji: "話す", hiragana: "はなす", arti: "Berbicara", kate: "Kerja" },
    { kanji: "買う", hiragana: "かう", arti: "Membeli", kate: "Kerja" },
    { kanji: "起きる", hiragana: "おきる", arti: "Bangun tidur", kate: "Kerja" },
    { kanji: "寝る", hiragana: "ねる", arti: "Tidur", kate: "Kerja" },
    { kanji: "勉強する", hiragana: "べんきょうする", arti: "Belajar", kate: "Kerja" },

    // Kelompok I (Bentuk Kamus)
    { kanji: "会う", hiragana: "あう", arti: "Bertemu", kate: "Kerja" },
    { kanji: "遊ぶ", hiragana: "あそぶ", arti: "Bermain", kate: "Kerja" },
    { kanji: "洗う", hiragana: "あらう", arti: "Mencuci", kate: "Kerja" },
    { kanji: "ある", hiragana: "ある", arti: "Ada (benda mati)", kate: "Kerja" },
    { kanji: "歩く", hiragana: "あるく", arti: "Berjalan", kate: "Kerja" },
    { kanji: "言う", hiragana: "いう", arti: "Berkata", kate: "Kerja" },
    { kanji: "急ぐ", hiragana: "いそぐ", arti: "Tergesa-gesa", kate: "Kerja" },
    { kanji: "いる", hiragana: "いる", arti: "Memerlukan / Butuh", kate: "Kerja" },
    { kanji: "動く", hiragana: "うごく", arti: "Bergerak", kate: "Kerja" },
    { kanji: "歌う", hiragana: "うたう", arti: "Bernyanyi", kate: "Kerja" },
    { kanji: "売る", hiragana: "うる", arti: "Menjual", kate: "Kerja" },
    { kanji: "置く", hiragana: "おく", arti: "Meletakkan", kate: "Kerja" },
    { kanji: "送る", hiragana: "おくる", arti: "Mengirim / Mengantar", kate: "Kerja" },
    { kanji: "押す", hiragana: "おす", arti: "Menekan / Mendorong", kate: "Kerja" },
    { kanji: "思い出す", hiragana: "おもいだす", arti: "Mengingat kembali", kate: "Kerja" },
    { kanji: "思う", hiragana: "おもう", arti: "Berpikir / Mengira", kate: "Kerja" },
    { kanji: "泳ぐ", hiragana: "およぐ", arti: "Berenang", kate: "Kerja" },
    { kanji: "下ろす", hiragana: "おろす", arti: "Menurunkan / Menarik (uang)", kate: "Kerja" },
    { kanji: "終わる", hiragana: "おわる", arti: "Selesai", kate: "Kerja" },
    { kanji: "返す", hiragana: "かえす", arti: "Mengembalikan", kate: "Kerja" },
    { kanji: "かかる", hiragana: "かかる", arti: "Memerlukan (waktu/biaya)", kate: "Kerja" },
    { kanji: "貸す", hiragana: "かす", arti: "Meminjamkan", kate: "Kerja" },
    { kanji: "勝つ", hiragana: "かつ", arti: "Menang", kate: "Kerja" },
    { kanji: "かぶる", hiragana: "かぶる", arti: "Memakai (topi)", kate: "Kerja" },
    { kanji: "頑張る", hiragana: "がんばる", arti: "Berusaha keras", kate: "Kerja" },
    { kanji: "切る", hiragana: "きる", arti: "Memotong", kate: "Kerja" },
    { kanji: "消す", hiragana: "けす", arti: "Mematikan / Menghapus", kate: "Kerja" },
    { kanji: "触る", hiragana: "さわる", arti: "Menyentuh", kate: "Kerja" },
    { kanji: "知る", hiragana: "しる", arti: "Mengetahui / Mengenal", kate: "Kerja" },
    { kanji: "吸う", hiragana: "すう", arti: "Menghisap / Merokok", kate: "Kerja" },
    { kanji: "住む", hiragana: "すむ", arti: "Tinggal", kate: "Kerja" },
    { kanji: "座る", hiragana: "すわる", arti: "Duduk", kate: "Kerja" },
    { kanji: "出す", hiragana: "だす", arti: "Mengeluarkan", kate: "Kerja" },
    { kanji: "立つ", hiragana: "たつ", arti: "Berdiri", kate: "Kerja" },
    { kanji: "使う", hiragana: "つかう", arti: "Menggunakan", kate: "Kerja" },
    { kanji: "着く", hiragana: "つく", arti: "Tiba / Sampai", kate: "Kerja" },
    { kanji: "作る", hiragana: "つくる", arti: "Membuat", kate: "Kerja" },
    { kanji: "連れて行く", hiragana: "つれていく", arti: "Mengajak pergi", kate: "Kerja" },
    { kanji: "手伝う", hiragana: "てつだう", arti: "Membantu", kate: "Kerja" },
    { kanji: "泊まる", hiragana: "とまる", arti: "Menginap", kate: "Kerja" },
    { kanji: "取る", hiragana: "とる", arti: "Mengambil / Memotret / Mendapat (usia)", kate: "Kerja" },
    { kanji: "直す", hiragana: "なおす", arti: "Memperbaiki / Membetulkan", kate: "Kerja" },
    { kanji: "なくす", hiragana: "なくす", arti: "Menghilangkan", kate: "Kerja" },
    { kanji: "習う", hiragana: "ならう", arti: "Belajar (dari guru)", kate: "Kerja" },
    { kanji: "なる", hiragana: "なる", arti: "Menjadi", kate: "Kerja" },
    { kanji: "脱ぐ", hiragana: "ぬぐ", arti: "Melepas (pakaian/sepatu)", kate: "Kerja" },
    { kanji: "登る", hiragana: "のぼる", arti: "Mendaki / Naik", kate: "Kerja" },
    { kanji: "乗る", hiragana: "のる", arti: "Naik (kendaraan)", kate: "Kerja" },
    { kanji: "入る", hiragana: "はいる", arti: "Masuk", kate: "Kerja" },
    { kanji: "はく", hiragana: "はく", arti: "Memakai (celana/sepatu)", kate: "Kerja" },
    { kanji: "働く", hiragana: "はたらく", arti: "Bekerja", kate: "Kerja" },
    { kanji: "払う", hiragana: "はらう", arti: "Membayar", kate: "Kerja" },
    { kanji: "弾く", hiragana: "ひく", arti: "Memainkan (alat musik dawai/piano)", kate: "Kerja" },
    { kanji: "引く", hiragana: "ひく", arti: "Menarik", kate: "Kerja" },
    { kanji: "降る", hiragana: "ふる", arti: "Turun (hujan/salju)", kate: "Kerja" },
    { kanji: "曲がる", hiragana: "まがる", arti: "Belok", kate: "Kerja" },
    { kanji: "待つ", hiragana: "まつ", arti: "Menunggu", kate: "Kerja" },
    { kanji: "回す", hiragana: "まわす", arti: "Memutar", kate: "Kerja" },
    { kanji: "持つ", hiragana: "もつ", arti: "Memiliki / Membawa", kate: "Kerja" },
    { kanji: "持って行く", hiragana: "もっていく", arti: "Membawa pergi", kate: "Kerja" },
    { kanji: "もらう", hiragana: "もらう", arti: "Menerima", kate: "Kerja" },
    { kanji: "役に立つ", hiragana: "やくにたつ", arti: "Berguna / Bermanfaat", kate: "Kerja" },
    { kanji: "休む", hiragana: "やすむ", arti: "Beristirahat / Libur / Absen", kate: "Kerja" },
    { kanji: "呼ぶ", hiragana: "よぶ", arti: "Memanggil", kate: "Kerja" },
    { kanji: "わかる", hiragana: "わかる", arti: "Mengerti / Paham", kate: "Kerja" },
    { kanji: "渡る", hiragana: "わたる", arti: "Menyeberang", kate: "Kerja" },

    // Kelompok II (Bentuk Kamus)
    { kanji: "開ける", hiragana: "あける", arti: "Membuka", kate: "Kerja" },
    { kanji: "あげる", hiragana: "あげる", arti: "Memberikan", kate: "Kerja" },
    { kanji: "集める", hiragana: "あつめる", arti: "Mengumpulkan", kate: "Kerja" },
    { kanji: "浴びる", hiragana: "あびる", arti: "Mandi (shower)", kate: "Kerja" },
    { kanji: "いる", hiragana: "いる", arti: "Ada (makhluk hidup)", kate: "Kerja" },
    { kanji: "入れる", hiragana: "いれる", arti: "Memasukkan", kate: "Kerja" },
    { kanji: "生まれる", hiragana: "うまれる", arti: "Lahir", kate: "Kerja" },
    { kanji: "教える", hiragana: "おしえる", arti: "Mengajar / Memberitahu", kate: "Kerja" },
    { kanji: "覚える", hiragana: "おぼえる", arti: "Mengingat / Menghafal", kate: "Kerja" },
    { kanji: "降りる", hiragana: "おりる", arti: "Turun (dari kendaraan)", kate: "Kerja" },
    { kanji: "換える", hiragana: "かえる", arti: "Menukar / Mengganti", kate: "Kerja" },
    { kanji: "かける", hiragana: "かける", arti: "Menelepon / Memakai (kacamata)", kate: "Kerja" },
    { kanji: "借りる", hiragana: "かりる", arti: "Meminjam", kate: "Kerja" },
    { kanji: "考える", hiragana: "かんがえる", arti: "Berpikir / Mempertimbangkan", kate: "Kerja" },
    { kanji: "着る", hiragana: "きる", arti: "Memakai (baju)", kate: "Kerja" },
    { kanji: "気をつける", hiragana: "きをつける", arti: "Berhati-hati / Memperhatikan", kate: "Kerja" },
    { kanji: "くれる", hiragana: "くれる", arti: "Memberikan (kepada saya)", kate: "Kerja" },
    { kanji: "閉める", hiragana: "しめる", arti: "Menutup", kate: "Kerja" },
    { kanji: "調べる", hiragana: "しらべる", arti: "Memeriksa / Mencari tahu", kate: "Kerja" },
    { kanji: "捨てる", hiragana: "すてる", arti: "Membuang", kate: "Kerja" },
    { kanji: "足りる", hiragana: "たりる", arti: "Cukup", kate: "Kerja" },
    { kanji: "疲れる", hiragana: "つかれる", arti: "Lelah / Capek", kate: "Kerja" },
    { kanji: "つける", hiragana: "つける", arti: "Menyalakan / Memasang", kate: "Kerja" },
    { kanji: "出かける", hiragana: "でかける", arti: "Pergi keluar", kate: "Kerja" },
    { kanji: "できる", hiragana: "できる", arti: "Bisa / Dapat / Selesai", kate: "Kerja" },
    { kanji: "出る", hiragana: "でる", arti: "Keluar", kate: "Kerja" },
    { kanji: "止める", hiragana: "とめる", arti: "Menghentikan / Memarkir", kate: "Kerja" },
    { kanji: "乗り換える", hiragana: "のりかえる", arti: "Berganti / Transit kendaraan", kate: "Kerja" },
    { kanji: "始める", hiragana: "はじめる", arti: "Memulai", kate: "Kerja" },
    { kanji: "負ける", hiragana: "まける", arti: "Kalah", kate: "Kerja" },
    { kanji: "見せる", hiragana: "みせる", arti: "Memperlihatkan", kate: "Kerja" },
    { kanji: "迎える", hiragana: "むかえる", arti: "Menjemput / Menyambut", kate: "Kerja" },
    { kanji: "やめる", hiragana: "やめる", arti: "Berhenti / Mengundurkan diri", kate: "Kerja" },
    { kanji: "忘れる", hiragana: "わすれる", arti: "Lupa", kate: "Kerja" },

    // Kata Benda
    { kanji: "私", hiragana: "わたし", arti: "Saya", kate: "Benda" },
    { kanji: "友達", hiragana: "ともだち", arti: "Teman", kate: "Benda" },
    { kanji: "先生", hiragana: "せんせい", arti: "Guru", kate: "Benda" },
    { kanji: "学校", hiragana: "がっこう", arti: "Sekolah", kate: "Benda" },
    { kanji: "駅", hiragana: "えき", arti: "Stasiun", kate: "Benda" },
    { kanji: "水", hiragana: "みず", arti: "Air", kate: "Benda" },
    { kanji: "花", hiragana: "はな", arti: "Bunga", kate: "Benda" },
    { kanji: "", hiragana: "だんだん", arti: "Lama - kelamaan", kate: "Benda" },
    { kanji: "", hiragana: "だいたい", arti: "Kira kira", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "昼", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "どんどん", hiragana: "ひる", arti: "", kate: "Benda" },
    { kanji: "", hiragana: "どおりに", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "昼", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "明", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },
    { kanji: "夜", hiragana: "よる", arti: "", kate: "Benda" },

    

    
    



    // Angka & Kata Bantu Bilangan
    { kanji: "一", hiragana: "いち", arti: "Satu (1)", kate: "Angka" },
    { kanji: "二", hiragana: "に", arti: "Dua (2)", kate: "Angka" },
    { kanji: "三", hiragana: "さん", arti: "Tiga (3)", kate: "Angka" },
    { kanji: "一つ", hiragana: "ひとつ", arti: "1 benda", kate: "Hitung" },
    { kanji: "二つ", hiragana: "ふたつ", arti: "2 benda", kate: "Hitung" },
    { kanji: "三つ", hiragana: "みっつ", arti: "3 benda", kate: "Hitung" },
    { kanji: "四つ", hiragana: "よっつ", arti: "4 benda", kate: "Hitung" },
    { kanji: "五つ", hiragana: "いつつ", arti: "5 benda", kate: "Hitung" },
    { kanji: "六つ", hiragana: "むっつ", arti: "6 benda", kate: "Hitung" },
    { kanji: "七つ", hiragana: "ななつ", arti: "7 benda", kate: "Hitung" },
    { kanji: "八つ", hiragana: "やっつ", arti: "8 benda", kate: "Hitung" },
    { kanji: "九つ", hiragana: "ここのつ", arti: "9 benda", kate: "Hitung" },
    { kanji: "十", hiragana: "とお", arti: "10 benda", kate: "Hitung" },
    { kanji: "一人", hiragana: "ひとり", arti: "1 orang", kate: "Hitung" },
    { kanji: "二人", hiragana: "ふたり", arti: "2 orang", kate: "Hitung" },
    { kanji: "一枚", hiragana: "いちまい", arti: "1 lembar / benda tipis datar", kate: "Hitung" },
    { kanji: "二枚", hiragana: "にまい", arti: "2 lembar / benda tipis datar", kate: "Hitung" },
    { kanji: "一台", hiragana: "いちだい", arti: "1 unit mesin / kendaraan", kate: "Hitung" },
    { kanji: "二台", hiragana: "にだい", arti: "2 unit mesin / kendaraan", kate: "Hitung" },
    { kanji: "一冊", hiragana: "いっさつ", arti: "1 jilid / buku", kate: "Hitung" },
    { kanji: "二冊", hiragana: "にさつ", arti: "2 jilid / buku", kate: "Hitung" },
    { kanji: "一着", hiragana: "いっちゃく", arti: "1 potong pakaian", kate: "Hitung" },
    { kanji: "二着", hiragana: "にちゃく", arti: "2 potong pakaian", kate: "Hitung" },
    { kanji: "一回", hiragana: "いっかい", arti: "1 kali (frekuensi)", kate: "Hitung" },
    { kanji: "二回", hiragana: "にかい", arti: "2 kali (frekuensi)", kate: "Hitung" },
    { kanji: "一個", hiragana: "いっこ", arti: "1 benda kecil", kate: "Hitung" },
    { kanji: "二個", hiragana: "にこ", arti: "2 benda kecil", kate: "Hitung" },
    { kanji: "一足", hiragana: "いっそく", arti: "1 pasang (sepatu / kaus kaki)", kate: "Hitung" },
    { kanji: "二足", hiragana: "にそく", arti: "2 pasang (sepatu / kaus kaki)", kate: "Hitung" },
    { kanji: "一軒", hiragana: "いっけん", arti: "1 buah rumah", kate: "Hitung" },
    { kanji: "二軒", hiragana: "にけん", arti: "2 buah rumah", kate: "Hitung" },
    { kanji: "一本", hiragana: "いっぽん", arti: "1 benda kurus & panjang", kate: "Hitung" },
    { kanji: "二本", hiragana: "にほん", arti: "2 benda kurus & panjang", kate: "Hitung" },
    { kanji: "一杯", hiragana: "いっぱい", arti: "1 cangkir / gelas", kate: "Hitung" },
    { kanji: "二杯", hiragana: "にはい", arti: "2 cangkir / gelas", kate: "Hitung" },
    { kanji: "一匹", hiragana: "いっぴき", arti: "1 ekor (binatang kecil/ikan/serangga)", kate: "Hitung" },
    { kanji: "二匹", hiragana: "にひき", arti: "2 ekor (binatang kecil/ikan/serangga)", kate: "Hitung" },

    // Hari & Ungkapan Waktu
    { kanji: "日曜日", hiragana: "にちようび", arti: "Hari Minggu", kate: "Hari" },
    { kanji: "月曜日", hiragana: "げつようび", arti: "Hari Senin", kate: "Hari" },
    { kanji: "火曜日", hiragana: "かようび", arti: "Hari Selasa", kate: "Hari" },
    { kanji: "水曜日", hiragana: "すいようび", arti: "Hari Rabu", kate: "Hari" },
    { kanji: "木曜日", hiragana: "もくようび", arti: "Hari Kamis", kate: "Hari" },
    { kanji: "金曜日", hiragana: "きんようび", arti: "Hari Jumat", kate: "Hari" },
    { kanji: "土曜日", hiragana: "どようび", arti: "Hari Sabtu", kate: "Hari" },
    { kanji: "何曜日", hiragana: "なんようび", arti: "Hari apa", kate: "Hari" },
    { kanji: "一昨日", hiragana: "おととい", arti: "Kemarin lusa", kate: "Hari" },
    { kanji: "昨日", hiragana: "きのう", arti: "Kemarin", kate: "Hari" },
    { kanji: "今日", hiragana: "きょう", arti: "Hari ini", kate: "Hari" },
    { kanji: "明日", hiragana: "あした", arti: "Besok", kate: "Hari" },
    { kanji: "明後日", hiragana: "あさって", arti: "Lusa", kate: "Hari" },
    { kanji: "毎日", hiragana: "まいにち", arti: "Setiap hari", kate: "Hari" },
    { kanji: "先週", hiragana: "せんしゅう", arti: "Minggu lalu", kate: "Hari" },
    { kanji: "今週", hiragana: "こんしゅう", arti: "Minggu ini", kate: "Hari" },
    { kanji: "来週", hiragana: "らいしゅう", arti: "Minggu depan", kate: "Hari" },
    { kanji: "毎週", hiragana: "まいしゅう", arti: "Setiap minggu", kate: "Hari" },
    { kanji: "先月", hiragana: "せんげつ", arti: "Bulan lalu", kate: "Hari" },
    { kanji: "今月", hiragana: "こんげつ", arti: "Bulan ini", kate: "Hari" },
    { kanji: "来月", hiragana: "らいげつ", arti: "Bulan depan", kate: "Hari" },
    { kanji: "毎月", hiragana: "まいつき", arti: "Setiap bulan", kate: "Hari" },
    { kanji: "去年", hiragana: "きょねん", arti: "Tahun lalu", kate: "Hari" },
    { kanji: "今年", hiragana: "ことし", arti: "Tahun ini", kate: "Hari" },
    { kanji: "来年", hiragana: "らいねん", arti: "Tahun depan", kate: "Hari" },
    { kanji: "毎年", hiragana: "まいとし", arti: "Setiap tahun", kate: "Hari" },
    // Kata sifat
    { kanji: "熱い / 暑い", hiragana: "あつい", arti: "Panas", kate: "Sifat" },
    { kanji: "寒い", hiragana: "さむい", arti: "Dingin (cuaca)", kate: "Sifat" },
    { kanji: "冷たい", hiragana: "つめたい", arti: "Dingin (benda)", kate: "Sifat" },
    { kanji: "暖かい / 温かい", hiragana: "あたたかい", arti: "Hangat", kate: "Sifat" },
    { kanji: "涼しい", hiragana: "すずしい", arti: "Sejuk", kate: "Sifat" },
    { kanji: "大きい", hiragana: "おおきい", arti: "Besar", kate: "Sifat" },
    { kanji: "小さい", hiragana: "ちいさい", arti: "Kecil", kate: "Sifat" },
    { kanji: "高い", hiragana: "たかい", arti: "Tinggi / Mahal", kate: "Sifat" },
    { kanji: "低い", hiragana: "ひくい", arti: "Rendah", kate: "Sifat" },
    { kanji: "安い", hiragana: "やすい", arti: "Murah", kate: "Sifat" },
    { kanji: "長い", hiragana: "ながい", arti: "Panjang", kate: "Sifat" },
    { kanji: "短い", hiragana: "みじかい", arti: "Pendek", kate: "Sifat" },
    { kanji: "新しい", hiragana: "あたらしい", arti: "Baru", kate: "Sifat" },
    { kanji: "古い", hiragana: "ふるい", arti: "Lama / Kuno", kate: "Sifat" },
    { kanji: "いい", hiragana: "いい", arti: "Bagus", kate: "Sifat" },
    { kanji: "悪い", hiragana: "わるい", arti: "Buruk", kate: "Sifat" },
    { kanji: "面白い", hiragana: "おもしろい", arti: "Menarik", kate: "Sifat" },
    { kanji: "つまらない", hiragana: "つまらない", arti: "Membosankan", kate: "Sifat" },
    { kanji: "楽しい", hiragana: "たのしい", arti: "Menyenangkan", kate: "Sifat" },
    { kanji: "うれしい", hiragana: "うれしい", arti: "Senang", kate: "Sifat" },
    { kanji: "悲しい", hiragana: "かなしい", arti: "Sedih", kate: "Sifat" },
    { kanji: "怖い", hiragana: "こわい", arti: "Takut / Menakutkan", kate: "Sifat" },
    { kanji: "忙しい", hiragana: "いそがしい", arti: "Sibuk", kate: "Sifat" },
    { kanji: "難しい", hiragana: "むずかしい", arti: "Sulit", kate: "Sifat" },
    { kanji: "やさしい", hiragana: "やさしい", arti: "Mudah / Baik hati", kate: "Sifat" },
    { kanji: "柔らかい", hiragana: "やわらかい", arti: "Lembut", kate: "Sifat" },
    { kanji: "硬い / 固い", hiragana: "かたい", arti: "Keras", kate: "Sifat" },
    { kanji: "重い", hiragana: "おもい", arti: "Berat", kate: "Sifat" },
    { kanji: "軽い", hiragana: "かるい", arti: "Ringan", kate: "Sifat" },
    { kanji: "速い / 早い", hiragana: "はやい", arti: "Cepat / Awal", kate: "Sifat" },
    { kanji: "遅い", hiragana: "おそい", arti: "Lambat / Terlambat", kate: "Sifat" },
    { kanji: "近い", hiragana: "ちかい", arti: "Dekat", kate: "Sifat" },
    { kanji: "遠い", hiragana: "とおい", arti: "Jauh", kate: "Sifat" },
    { kanji: "広い", hiragana: "ひろい", arti: "Luas", kate: "Sifat" },
    { kanji: "狭い", hiragana: "せまい", arti: "Sempit", kate: "Sifat" },
    { kanji: "明るい", hiragana: "あかるい", arti: "Terang / Ceria", kate: "Sifat" },
    { kanji: "暗い", hiragana: "くらい", arti: "Gelap", kate: "Sifat" },
    { kanji: "うるさい", hiragana: "うるさい", arti: "Berisik", kate: "Sifat" },
    { kanji: "おいしい", hiragana: "おいしい", arti: "Enak", kate: "Sifat" },
    { kanji: "まずい", hiragana: "まずい", arti: "Tidak enak", kate: "Sifat" },
    { kanji: "甘い", hiragana: "あまい", arti: "Manis", kate: "Sifat" },
    { kanji: "辛い", hiragana: "からい", arti: "Pedas", kate: "Sifat" },
    { kanji: "苦い", hiragana: "にがい", arti: "Pahit", kate: "Sifat" },
    { kanji: "酸っぱい", hiragana: "すっぱい", arti: "Asam", kate: "Sifat" },
    { kanji: "しょっぱい", hiragana: "しょっぱい", arti: "Asin", kate: "Sifat" },
    { kanji: "細い", hiragana: "ほそい", arti: "Tipis / Kurus", kate: "Sifat" },
    { kanji: "太い", hiragana: "ふとい", arti: "Tebal / Besar", kate: "Sifat" },
    { kanji: "強い", hiragana: "つよい", arti: "Kuat", kate: "Sifat" },
    { kanji: "弱い", hiragana: "よわい", arti: "Lemah", kate: "Sifat" },
    { kanji: "痛い", hiragana: "いたい", arti: "Sakit", kate: "Sifat" },
    { kanji: "眠い", hiragana: "ねむい", arti: "Mengantuk", kate: "Sifat" },
    { kanji: "欲しい", hiragana: "ほしい", arti: "Ingin", kate: "Sifat" },
    { kanji: "素晴らしい", hiragana: "すばらしい", arti: "Luar biasa", kate: "Sifat" },
    { kanji: "正しい", hiragana: "ただしい", arti: "Benar", kate: "Sifat" },
    { kanji: "美しい", hiragana: "うつくしい", arti: "Indah", kate: "Sifat" },
    { kanji: "厳しい", hiragana: "きびしい", arti: "Ketat / Keras", kate: "Sifat" },
    { kanji: "寂しい", hiragana: "さびしい", arti: "Kesepian", kate: "Sifat" },
    { kanji: "悔しい", hiragana: "くやしい", arti: "Kesal / Menyesal", kate: "Sifat" },
    { kanji: "すごい", hiragana: "すごい", arti: "Hebat", kate: "Sifat" },

    // Kata Sifat な (な形容詞) — 40 kosakata
    { kanji: "静か", hiragana: "しずか", arti: "Tenang", kate: "Sifat" },
    { kanji: "にぎやか", hiragana: "にぎやか", arti: "Ramai", kate: "Sifat" },
    { kanji: "きれい", hiragana: "きれい", arti: "Bersih / Cantik", kate: "Sifat" },
    { kanji: "有名", hiragana: "ゆうめい", arti: "Terkenal", kate: "Sifat" },
    { kanji: "親切", hiragana: "しんせつ", arti: "Baik hati", kate: "Sifat" },
    { kanji: "元気", hiragana: "げんき", arti: "Sehat / Bersemangat", kate: "Sifat" },
    { kanji: "便利", hiragana: "べんり", arti: "Praktis", kate: "Sifat" },
    { kanji: "不便", hiragana: "ふべん", arti: "Tidak praktis", kate: "Sifat" },
    { kanji: "暇", hiragana: "ひま", arti: "Senggang", kate: "Sifat" },
    { kanji: "大変", hiragana: "たいへん", arti: "Berat / Sulit", kate: "Sifat" },
    { kanji: "簡単", hiragana: "かんたん", arti: "Mudah / Sederhana", kate: "Sifat" },
    { kanji: "上手", hiragana: "じょうず", arti: "Mahir", kate: "Sifat" },
    { kanji: "下手", hiragana: "へた", arti: "Tidak mahir", kate: "Sifat" },
    { kanji: "好き", hiragana: "すき", arti: "Suka", kate: "Sifat" },
    { kanji: "嫌い", hiragana: "きらい", arti: "Tidak suka", kate: "Sifat" },
    { kanji: "大好き", hiragana: "だいすき", arti: "Sangat suka", kate: "Sifat" },
    { kanji: "大嫌い", hiragana: "だいきらい", arti: "Sangat tidak suka", kate: "Sifat" },
    { kanji: "大事", hiragana: "だいじ", arti: "Penting", kate: "Sifat" },
    { kanji: "安全", hiragana: "あんぜん", arti: "Aman", kate: "Sifat" },
    { kanji: "危険", hiragana: "きけん", arti: "Berbahaya", kate: "Sifat" },
    { kanji: "まじめ", hiragana: "まじめ", arti: "Serius / Rajin", kate: "Sifat" },
    { kanji: "残念", hiragana: "ざんねん", arti: "Disayangkan", kate: "Sifat" },
    { kanji: "特別", hiragana: "とくべつ", arti: "Khusus", kate: "Sifat" },
    { kanji: "複雑", hiragana: "ふくざつ", arti: "Rumit", kate: "Sifat" },
    { kanji: "幸せ", hiragana: "しあわせ", arti: "Bahagia", kate: "Sifat" },
    { kanji: "心配", hiragana: "しんぱい", arti: "Khawatir", kate: "Sifat" },
    { kanji: "平気", hiragana: "へいき", arti: "Tidak masalah", kate: "Sifat" },
    { kanji: "丈夫", hiragana: "じょうぶ", arti: "Kuat / Kokoh", kate: "Sifat" },
    { kanji: "ていねい", hiragana: "ていねい", arti: "Sopan / Teliti", kate: "Sifat" },
    { kanji: "楽", hiragana: "らく", arti: "Mudah / Nyaman", kate: "Sifat" },
    { kanji: "いや", hiragana: "いや", arti: "Tidak suka / Tidak menyenangkan", kate: "Sifat" },
    { kanji: "不思議", hiragana: "ふしぎ", arti: "Aneh / Misterius", kate: "Sifat" },
    { kanji: "すてき", hiragana: "すてき", arti: "Bagus / Menawan", kate: "Sifat" },
    { kanji: "りっぱ", hiragana: "りっぱ", arti: "Hebat / Megah", kate: "Sifat" },
    { kanji: "まっすぐ", hiragana: "まっすぐ", arti: "Lurus", kate: "Sifat" },
    { kanji: "必要", hiragana: "ひつよう", arti: "Perlu", kate: "Sifat" },
    { kanji: "むだ", hiragana: "むだ", arti: "Sia-sia", kate: "Sifat" },
    { kanji: "自由", hiragana: "じゆう", arti: "Bebas", kate: "Sifat" },

];

let fnState = {
    selectedCats: ['all'],
    filteredList: [...vocabData],
    cardIndex: 0,
    page: 1,
    reverse: false,
    spoiler: true,
    looping: false,
    kotoba: true,
    hideJP: false,
    hideID: true,
    hideHira: false,
    peekedCells: {},
    timerId: null,
    sortAsc: true
};

function fnInitKosakata() {
    fnUpdateFilter();
}

function fnResetFilter() {
    fnState.selectedCats = ['all'];
    document.querySelectorAll('#fnCatBar .fn-cat-btn').forEach(b => b.classList.remove('active'));
    document.querySelector('#fnCatBar .fn-cat-btn[data-cat="all"]')?.classList.add('active');
    fnUpdateFilter();
}

function fnNextCat() {
    const btns = Array.from(document.querySelectorAll('#fnCatBar .fn-cat-btn[data-cat]'));
    const activeIdx = btns.findIndex(b => b.classList.contains('active'));
    const nextBtn = btns[(activeIdx + 1) % btns.length];
    if (nextBtn) fnSelectCat(nextBtn.dataset.cat, nextBtn);
}

function fnSelectCat(cat, btn) {
    const isMulti = document.getElementById('fnMultiCat')?.checked;
    const allBtns = document.querySelectorAll('#fnCatBar .fn-cat-btn[data-cat]');

    if (!isMulti || cat === 'all') {
        fnState.selectedCats = [cat];
        allBtns.forEach(b => b.classList.remove('active'));
        if (btn) btn.classList.add('active');
    } else {
        fnState.selectedCats = fnState.selectedCats.filter(c => c !== 'all');
        document.querySelector('#fnCatBar .fn-cat-btn[data-cat="all"]')?.classList.remove('active');

        if (fnState.selectedCats.includes(cat)) {
            fnState.selectedCats = fnState.selectedCats.filter(c => c !== cat);
            btn.classList.remove('active');
        } else {
            fnState.selectedCats.push(cat);
            btn.classList.add('active');
        }

        if (fnState.selectedCats.length === 0) {
            fnState.selectedCats = ['all'];
            document.querySelector('#fnCatBar .fn-cat-btn[data-cat="all"]')?.classList.add('active');
        }
    }
    fnUpdateFilter();
}

function fnUpdateFilter() {
    const searchVal = document.getElementById('searchInput')?.value.toLowerCase() || '';
    fnState.filteredList = vocabData.filter(item => {
        const matchCat = fnState.selectedCats.includes('all') || fnState.selectedCats.includes(item.kate);
        const matchSearch = item.kanji.toLowerCase().includes(searchVal) ||
                            item.hiragana.toLowerCase().includes(searchVal) ||
                            item.arti.toLowerCase().includes(searchVal);
        return matchCat && matchSearch;
    });

    fnState.cardIndex = 0;
    fnState.page = 1;
    fnState.peekedCells = {};
    fnRenderStage();
    fnRenderTable();
}

function fnRenderStage() {
    const mainWord = document.getElementById('fnMainWord');
    const subMeaning = document.getElementById('fnSubMeaning');
    const hideHira = document.getElementById('fnHideHiraChk')?.checked;
    const mode = document.querySelector('input[name="fnMode"]:checked')?.value || 'review';

    if (!mainWord || fnState.filteredList.length === 0) {
        if (mainWord) mainWord.textContent = "Tidak ada data";
        if (subMeaning) subMeaning.textContent = "";
        return;
    }

    const item = fnState.filteredList[fnState.cardIndex];
    const jpDisplay = item.kanji !== "ー" ? item.kanji : item.hiragana;
    const hiraHtml = (!hideHira && item.kanji !== item.hiragana) ? `<span>(${item.hiragana})</span>` : '';

    if (!fnState.reverse) {
        mainWord.innerHTML = `${jpDisplay} ${hiraHtml}`;
        subMeaning.textContent = item.arti;
    } else {
        mainWord.innerHTML = item.arti;
        subMeaning.innerHTML = `${jpDisplay} ${hiraHtml}`;
    }

    const quizArea = document.getElementById('fnQuizArea');
    const essayArea = document.getElementById('fnEssayArea');
    quizArea.style.display = 'none';
    essayArea.style.display = 'none';

    if (mode === 'review') {
        subMeaning.style.visibility = 'visible';
    } else if (mode === 'quiz') {
        subMeaning.style.visibility = 'hidden';
        quizArea.style.display = 'flex';
        fnBuildQuizOptions(item);
    } else if (mode === 'essay') {
        subMeaning.style.visibility = 'hidden';
        essayArea.style.display = 'flex';
        document.getElementById('fnEssayInput').value = '';
        document.getElementById('fnEssayFeedback').textContent = '';
    }
}

function fnSwitchMode() {
    fnRenderStage();
}

function fnBuildQuizOptions(correctItem) {
    const quizArea = document.getElementById('fnQuizArea');
    let choices = [correctItem];
    let pool = vocabData.filter(v => v.arti !== correctItem.arti);
    pool.sort(() => Math.random() - 0.5);
    choices.push(...pool.slice(0, 3));
    choices.sort(() => Math.random() - 0.5);

    quizArea.innerHTML = choices.map(c => {
        const label = !fnState.reverse ? c.arti : c.hiragana;
        const isCorrect = c.arti === correctItem.arti;
        return `<button class="fn-quiz-opt" onclick="fnCheckQuiz(this, ${isCorrect})">${label}</button>`;
    }).join('');
}

function fnCheckQuiz(btn, isCorrect) {
    if (isCorrect) {
        btn.style.background = "#16a34a";
        btn.style.borderColor = "#16a34a";
        document.getElementById('fnSubMeaning').style.visibility = 'visible';
    } else {
        btn.style.background = "#dc2626";
        btn.style.borderColor = "#dc2626";
    }
}

function fnCheckEssay() {
    const item = fnState.filteredList[fnState.cardIndex];
    const input = document.getElementById('fnEssayInput').value.trim().toLowerCase();
    const target = (!fnState.reverse ? item.arti : item.hiragana).toLowerCase();
    const fb = document.getElementById('fnEssayFeedback');

    if (target.includes(input) && input.length > 0) {
        fb.textContent = "Benar! 🎉";
        fb.style.color = "#4ade80";
        document.getElementById('fnSubMeaning').style.visibility = 'visible';
    } else {
        fb.textContent = `Jawaban: ${!fnState.reverse ? item.arti : item.hiragana}`;
        fb.style.color = "#f87171";
    }
}

function fnNextCard() {
    if (fnState.filteredList.length === 0) return;
    const isRandom = document.getElementById('fnRandomSelect')?.checked;
    if (isRandom) {
        fnState.cardIndex = Math.floor(Math.random() * fnState.filteredList.length);
    } else {
        if (fnState.cardIndex + 1 >= fnState.filteredList.length && !fnState.looping) {
            fnState.cardIndex = 0;
        } else {
            fnState.cardIndex = (fnState.cardIndex + 1) % fnState.filteredList.length;
        }
    }
    fnRenderStage();
}

function fnToggleSetting(key) {
    fnState[key] = !fnState[key];
    const labels = {
        reverse: `Reverse: ${fnState.reverse ? 'ON' : 'OFF'}`,
        spoiler: `Spoiler: ${fnState.spoiler ? 'ON' : 'OFF'}`,
        looping: `Looping: ${fnState.looping ? 'ON' : 'OFF'}`,
        kotoba: `Kotoba: ${fnState.kotoba ? 'ON' : 'OFF'}`
    };
    const btnId = 'btnFn' + key.charAt(0).toUpperCase() + key.slice(1);
    const btn = document.getElementById(btnId);
    if (btn) btn.textContent = labels[key];

    if (key === 'spoiler') {
        fnState.hideID = fnState.spoiler;
        fnState.peekedCells = {};
        document.getElementById('btnHideID').textContent = fnState.hideID ? 'Unhide ID' : 'Hide ID';
        fnRenderTable();
    }
    if (key === 'kotoba') {
        fnState.hideJP = !fnState.kotoba;
        fnState.peekedCells = {};
        document.getElementById('btnHideJP').textContent = fnState.hideJP ? 'Unhide JP' : 'Hide JP';
        fnRenderTable();
    }
    if (key === 'reverse') fnRenderStage();
}

function fnApplyTimer() {
    document.getElementById('fnTimerActive').checked = true;
    fnToggleAutoTimer();
}

function fnToggleAutoTimer() {
    clearInterval(fnState.timerId);
    const active = document.getElementById('fnTimerActive')?.checked;
    const sec = parseInt(document.getElementById('fnTimerSec')?.value || 10);
    if (active && sec > 0) {
        fnState.timerId = setInterval(() => {
            fnNextCard();
        }, sec * 1000);
    }
}

function fnToggleCol(col) {
    if (col === 'jp') {
        fnState.hideJP = !fnState.hideJP;
        document.getElementById('btnHideJP').textContent = fnState.hideJP ? 'Unhide JP' : 'Hide JP';
    } else if (col === 'id') {
        fnState.hideID = !fnState.hideID;
        document.getElementById('btnHideID').textContent = fnState.hideID ? 'Unhide ID' : 'Hide ID';
    } else if (col === 'hira') {
        fnState.hideHira = !fnState.hideHira;
        document.getElementById('btnHideHiraCol').textContent = fnState.hideHira ? 'Unhide Hira' : 'Hide Hira';
    }
    fnState.peekedCells = {};
    fnRenderTable();
}

function fnPeekCell(key) {
    fnState.peekedCells[key] = true;
    fnRenderTable();
}

function fnShuffleTable() {
    fnState.filteredList.sort(() => Math.random() - 0.5);
    fnResetAndRenderTable();
}

function fnSortTable(col) {
    fnState.sortAsc = !fnState.sortAsc;
    fnState.filteredList.sort((a, b) => {
        const valA = col === 'jp' ? a.hiragana : a.arti;
        const valB = col === 'jp' ? b.hiragana : b.arti;
        return fnState.sortAsc ? valA.localeCompare(valB) : valB.localeCompare(valA);
    });
    fnRenderTable();
}

function fnResetAndRenderTable() {
    fnUpdateFilter();
}

function fnChangePage(step) {
    const perPage = parseInt(document.getElementById('wordsPerPage')?.value || 10);
    const totalPages = Math.ceil(fnState.filteredList.length / perPage) || 1;
    fnState.page = fnState.page + step > totalPages ? 1 : (fnState.page + step < 1 ? totalPages : fnState.page + step);
    fnRenderTable();
}

function fnJumpPage(val) {
    const perPage = parseInt(document.getElementById('wordsPerPage')?.value || 10);
    const totalPages = Math.ceil(fnState.filteredList.length / perPage) || 1;
    let p = parseInt(val) || 1;
    if (p < 1) p = 1;
    if (p > totalPages) p = totalPages;
    fnState.page = p;
    fnRenderTable();
}

function fnRenderTable() {
    const tbody = document.getElementById('vocab-tbody');
    if (!tbody) return;

    const perPage = parseInt(document.getElementById('wordsPerPage')?.value || 10);
    const totalPages = Math.ceil(fnState.filteredList.length / perPage) || 1;
    if (fnState.page > totalPages) fnState.page = totalPages;

    const start = (fnState.page - 1) * perPage;
    const paged = fnState.filteredList.slice(start, start + perPage);

    if (paged.length === 0) {
        tbody.innerHTML = `<tr><td colspan="3" style="padding:20px; color:var(--text-muted);">Tidak ada kosakata ditemukan.</td></tr>`;
    } else {
        tbody.innerHTML = paged.map((item, idx) => {
            const gIdx = start + idx;
            const jpText = item.kanji;
            const hiraSub = (!fnState.hideHira && item.kanji !== item.hiragana) ? ` <small style="color:var(--accent-blue);">(${item.hiragana})</small>` : '';

            let jpCell = '';
            if (fnState.hideJP && !fnState.peekedCells[`jp-${gIdx}`]) {
                jpCell = `<button class="fn-peek-box" onclick="fnPeekCell('jp-${gIdx}')" title="Lihat"><i class="fa-solid fa-window-maximize"></i></button>`;
            } else {
                jpCell = `<span class="jp-text">${jpText}</span>${hiraSub}`;
            }

            let idCell = '';
            if (fnState.hideID && !fnState.peekedCells[`id-${gIdx}`]) {
                idCell = `<button class="fn-peek-box" onclick="fnPeekCell('id-${gIdx}')" title="Lihat Arti"><i class="fa-solid fa-window-maximize"></i></button>`;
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

    const pageInput = document.getElementById('fnPageInput');
    const totalSpan = document.getElementById('fnTotalPages');
    if (pageInput) pageInput.value = fnState.page;
    if (totalSpan) totalSpan.textContent = totalPages;

    const pageNums = document.getElementById('fnPageNumbers');
    if (pageNums) {
        let html = '';
        for (let i = 1; i <= totalPages; i++) {
            html += `<button class="fn-page-btn ${i === fnState.page ? 'active' : ''}" onclick="fnJumpPage(${i})">${i}</button>`;
        }
        pageNums.innerHTML = html;
    }
}