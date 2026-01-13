
// Normalization Dictionary (Subset of most common Indonesian slang)
const KAMUS_BAKU = {
    "ak": "aku", "yg": "yang", "ga": "tidak", "gak": "tidak", "nggak": "tidak",
    "tp": "tapi", "krn": "karena", "kalo": "kalau", "kl": "kalau", "jd": "jadi",
    "bgt": "banget", "dg": "dengan", "dgn": "dengan", "sy": "saya", "gw": "saya",
    "gue": "saya", "lu": "kamu", "lo": "kamu", "u": "kamu", "knp": "kenapa",
    "blm": "belum", "udh": "sudah", "udah": "sudah", "sdh": "sudah", "aja": "saja",
    "jg": "juga", "bs": "bisa", "bisa": "bisa", "tuh": "itu", "nih": "ini",
    "sih": "sih", "kok": "kok", "kek": "kayak", "kayak": "seperti", "kyk": "seperti",
    "bkn": "bukan", "utk": "untuk", "sm": "sama", "ad": "ada", "tau": "tahu",
    "gimana": "bagaimana", "gmn": "bagaimana", "dlm": "dalam", "dr": "dari",
    "pake": "pakai", "mw": "mau", "mau": "mau", "mo": "mau", "laen": "lain",
    "krja": "kerja", "br": "baru", "trus": "terus", "msk": "masuk", "dpt": "dapat",
    "mn": "mana", "sapa": "siapa", "km": "kamu", "kmrn": "kemarin", "bbrp": "beberapa",
    "cm": "cuma", "cuman": "cuma", "org": "orang", "trs": "terus", "skrg": "sekarang",
    "gt": "gitu", "gitu": "begitu", "ny": "nya", "pas": "saat", "emg": "memang",
    "jgn": "jangan", "lgi": "lagi", "lg": "lagi", "bnyk": "banyak", "byk": "banyak",
    "lbh": "lebih", "dikit": "sedikit", "biar": "agar", "smpe": "sampai", "sampe": "sampai",
    "sbg": "sebagai", "thd": "terhadap", "dl": "dulu", "dlu": "dulu", "pd": "pada",
    "wuwa": "wuthering waves", "char": "karakter", "gacha": "undian", "dev": "pengembang"
};

// Keyword Dictionaries
const POSITIVE_WORDS = new Set([
    "bagus", "keren", "seru", "asik", "asyik", "mantap", "terbaik", "best", "suka",
    "cinta", "puas", "senang", "bahagia", "wangi", "wangy", "gacor", "indah",
    "smooth", "lancar", "ringan", "top", "gg", "op", "imba", "meta", "epik",
    "epic", "menarik", "rapi", "optimis", "semangat", "hebat", "jenius", "kreatif",
    "nyaman", "worth", "sepadan", "lumayan", "oke", "ok", "good", "nice", "love",
    "improve", "kemajuan", "bantu", "ramah", "cepat", "responsive"
]);

const NEGATIVE_WORDS = new Set([
    "jelek", "buruk", "parah", "ampas", "sampah", "kecewa", "benci", "kesal",
    "sebal", "marah", "bosan", "boring", "garing", "sulit", "susah", "berat",
    "lag", "ngelag", "stutter", "patah", "bug", "glitch", "error", "crash",
    "suram", "gagal", "batal", "rugi", "mahal", "pelit", "lambat", "lemot",
    "toxic", "burik", "kabur", "pecah", "hancur", "rusak", "payah", "lemah",
    "nerf", "drop", "fps", "frame", "panas", "boros", "turu", "dead", "mati"
]);

export const analyzeSentiment = (text) => {
    // 1. Preprocessing (Lowercase, Remove symbols)
    let cleanText = text.toLowerCase()
        .replace(/https?\:\/\/\S+/g, '') // remove URL
        .replace(/[^a-z0-9\s]/g, ' ')     // remove symbols
        .replace(/\s+/g, ' ')             // collapse spaces
        .trim();

    // 2. Tokenization & Normalization
    const tokens = cleanText.split(' ').map(token => KAMUS_BAKU[token] || token);
    const normalizedText = tokens.join(' ');

    // 3. Scoring
    let score = 0;
    let posCount = 0;
    let negCount = 0;
    const matches = [];

    tokens.forEach(token => {
        if (POSITIVE_WORDS.has(token)) {
            score += 1;
            posCount++;
            matches.push({ word: token, type: 'positive' });
        } else if (NEGATIVE_WORDS.has(token)) {
            score -= 1;
            negCount++;
            matches.push({ word: token, type: 'negative' });
        }
    });

    // 4. Determine Label
    let sentiment = 'Neutral';
    let confidence = 0.5; // Base confidence

    if (score > 0) {
        sentiment = 'Positive';
        confidence = 0.5 + Math.min(0.45, (score / tokens.length) + (posCount * 0.1));
    } else if (score < 0) {
        sentiment = 'Negative';
        confidence = 0.5 + Math.min(0.45, (Math.abs(score) / tokens.length) + (negCount * 0.1));
    } else {
        // Tie-breaker or purely neutral
        confidence = 0.6;
    }

    // Cap confidence
    confidence = Math.min(0.99, confidence);

    return {
        sentiment,
        score,
        confidence: (confidence * 100).toFixed(2) + '%',
        normalizedText,
        matches,
        originalText: text
    };
};
