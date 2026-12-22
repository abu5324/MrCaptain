const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));
app.get("/health", (req, res) => res.send("ok"));

// ---------- সেটিংস ----------
const TOPICS = ["music", "sports", "movies", "gaming", "study", "tech", "travel", "food"];
const FALLBACK_MS = 12 * 1000;            // টপিক না মিললে এর পর যে কারও সাথে ম্যাচ
const REMATCH_MS = 90 * 1000;             // "আবার কথা বলতে চাই" অনুরোধের সময়
const REPORT_WINDOW_MS = 60 * 60 * 1000;  // রিপোর্ট গোনার সময়সীমা (১ ঘণ্টা)
const REPORT_THRESHOLD = 3;               // কতজন আলাদা মানুষ রিপোর্ট করলে ব্যান
const BAN_STEPS = [30 * 60 * 1000, 6 * 60 * 60 * 1000, 24 * 60 * 60 * 1000]; // ৩০ মিনিট, ৬ ঘণ্টা, ২৪ ঘণ্টা

// ---------- ফিল্টার ----------
const BN_DIGITS = { "০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9" };

function normalize(text) {
  return text
    .normalize("NFKC")
    .replace(/[\u200b-\u200d\u2060\ufeff]/g, "")
    .replace(/[০-৯]/g, (d) => BN_DIGITS[d])
    .toLowerCase();
}

function escapeRe(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

// সংখ্যার কথা (ইংরেজি, বাংলিশ, বাংলা) -> ডিজিট
const NUM_WORDS = {
  zero: "0", one: "1", two: "2", three: "3", four: "4", five: "5", six: "6", seven: "7", eight: "8", nine: "9",
  shunno: "0", sunno: "0", shunyo: "0", ek: "1", dui: "2", tin: "3", char: "4", pach: "5", panch: "5",
  choy: "6", chhoy: "6", shat: "7", saat: "7", aat: "8", noy: "9",
  "শূন্য": "0", "শুন্য": "0", "এক": "1", "দুই": "2", "তিন": "3", "চার": "4", "পাঁচ": "5", "পাচ": "5",
  "ছয়": "6", "সাত": "7", "আট": "8", "নয়": "9",
};
const NUM_MAP = new Map(Object.entries(NUM_WORDS).map(([k, v]) => [normalize(k), v]));

function wordsToDigits(text) {
  return text.replace(/[\p{L}\p{M}\p{N}]+/gu, (tok) => {
    if (NUM_MAP.has(tok)) return NUM_MAP.get(tok);
    if (/^[o\d]+$/.test(tok) && /\d/.test(tok)) return tok.replace(/o/g, "0");
    return tok;
  });
}

function hasPhoneNumber(text) {
  const conv = wordsToDigits(text);
  // ৯ বা তার বেশি ডিজিট পাশাপাশি (মাঝে স্পেস, ড্যাশ, ডট থাকলেও)
  if (/(?:\d[\s._\-,()+*|]*){9,}/.test(conv)) return true;
  // মাঝে শব্দ ঢুকিয়ে ভাগ করে লিখলেও: মোট ১১ ডিজিটের বেশি
  const total = (conv.match(/\d/g) || []).length;
  return total >= 11;
}

const TLDS = "com|net|org|xyz|me|io|bd|info|link|ly|co|tv|app|site|online|shop|top|club|live|vip|bet|win";
const LINK_RE = new RegExp(
  "(https?:\\/\\/|www\\.|\\b[a-z0-9-]+\\.(?:" + TLDS + ")\\b|\\bdot\\s*(?:" + TLDS + ")\\b)",
  "i"
);
const BN_LINK_RE = /ডট\s*(?:কম|নেট|অর্গ)/;
const HANDLE_RE = /@[\p{L}\p{N}_.]{3,}/u;

const BLOCKED_WORDS_EN = [
  "facebook", "fb", "insta", "instagram", "whatsapp", "telegram", "imo",
  "snapchat", "tiktok", "messenger", "discord", "youtube", "subscribe",
  "follow me", "inbox me", "inbox", "bet", "betting", "casino", "jackpot",
  "1xbet", "melbet", "mostbet", "linebet", "betwinner", "parimatch",
  "crickex", "babu88", "jeetbuzz", "lottery", "investment", "earn money",
  "bkash", "nagad", "rocket", "gmail", "hotmail", "yahoo"
];
const EN_RE = new RegExp("\\b(?:" + BLOCKED_WORDS_EN.map(escapeRe).join("|") + ")\\b", "i");

// ঘুরিয়ে/ফাঁক দিয়ে লিখলে ধরার জন্য (যেমন: f a c e b o o k)
const SQUASH_WORDS = [
  "facebook", "instagram", "whatsapp", "telegram", "snapchat", "messenger", "discord",
  "youtube", "tiktok", "casino", "betting", "jackpot", "lottery", "hotmail",
  "betwinner", "parimatch", "crickex", "jeetbuzz", "mostbet", "melbet", "linebet"
];
const LEET = { "0": "o", "1": "i", "3": "e", "4": "a", "5": "s", "7": "t", "@": "a", "$": "s", "!": "i" };
function squash(text) {
  return text.replace(/[013457@$!]/g, (c) => LEET[c]).replace(/[^a-z]/g, "");
}

const BN_LONG = [
  "ফেসবুক", "ইনস্টাগ্রাম", "ইন্সটাগ্রাম", "হোয়াটসঅ্যাপ", "হোয়াটসএপ", "টেলিগ্রাম",
  "ইনবক্স", "ক্যাসিনো", "বেটিং", "লটারি", "জুয়া", "ইউটিউব", "টিকটক", "মেসেঞ্জার"
].map(normalize);
const BN_SHORT = ["ইমো", "ফেবু"];
const BN_SHORT_RE = new RegExp(
  "(?<![\\p{L}\\p{M}])(?:" + BN_SHORT.map((w) => escapeRe(normalize(w))).join("|") + ")(?:তে|র|কে|ে)?(?![\\p{L}\\p{M}])",
  "u"
);

// ব্লক হলে কারণের কোড ফেরত দেয় (ভাষা অনুযায়ী লেখা ক্লায়েন্ট দেখায়)
function isBlocked(raw) {
  const text = normalize(raw);

  if (hasPhoneNumber(text)) return "phone";
  if (LINK_RE.test(text) || BN_LINK_RE.test(text)) return "link";
  if (HANDLE_RE.test(text)) return "handle";
  if (EN_RE.test(text)) return "content";

  const squashed = squash(text);
  for (const w of SQUASH_WORDS) if (squashed.includes(w)) return "content";

  const noSpace = text.replace(/[\s._\-]/g, "");
  for (const w of BN_LONG) if (noSpace.includes(w)) return "content";
  if (BN_SHORT_RE.test(text)) return "content";

  return null;
}

// ---------- গালিগালাজ ঢেকে দেওয়া ----------
// নিজে শব্দ যোগ করতে চাইলে নিচের তালিকায় যোগ করুন
const PROF_EN = ["fuck", "shit", "bitch", "asshole", "bastard", "dick", "pussy", "slut", "whore", "cunt", "motherfucker"];
const PROF_ROMAN = [
  "madarchod", "madarchud", "bhenchod", "behenchod", "bhosdi", "bokachoda", "bokachuda",
  "chudi", "chuda", "chudir", "chod", "chodna", "khanki", "khankir", "harami", "haramzada", "haramjada", "kuttar"
];
const PROF_BN = [
  "মাদারচোদ", "মাদারচুদ", "চোদ", "চুদ", "চুদি", "চোদা", "চোদে", "চুদির", "খানকি", "খানকির",
  "মাগি", "মাগী", "হারামি", "হারামজাদা", "কুত্তা", "কুত্তার", "বেশ্যা", "বাল", "ভোদা", "পোদ"
];

// একই অক্ষর বারবার লিখলেও ধরবে (যেমন fuuuck)
function runPattern(word) {
  const chars = Array.from(word);
  let out = "";
  for (let i = 0; i < chars.length; ) {
    let n = 1;
    while (chars[i + n] === chars[i]) n++;
    out += escapeRe(chars[i]) + "{" + n + ",}";
    i += n;
  }
  return out;
}

const PROF_RES = [
  ...PROF_EN.map((w) => new RegExp("(?<![a-z0-9])" + runPattern(w.normalize("NFKC")) + "[a-z]*", "giu")),
  ...[...PROF_ROMAN, ...PROF_BN].map(
    (w) => new RegExp("(?<![\\p{L}\\p{M}\\p{N}])" + runPattern(w.normalize("NFKC")) + "(?![\\p{L}\\p{M}\\p{N}])", "giu")
  ),
];

function maskProfanity(text) {
  const base = text.normalize("NFKC");
  let out = base;
  for (const re of PROF_RES) {
    out = out.replace(re, (m) => "*".repeat(Math.min(Array.from(m).length, 8)));
  }
  return out === base ? text : out;
}

// ---------- অবস্থা ----------
const partners = new Map();        // socket.id -> partner socket
let queue = [];                    // { socket, topics, since }
const reportsAgainst = new Map();  // cid -> Map(reporterCid -> time)
const bans = new Map();            // cid -> { until, level }

function getBan(cid) {
  const b = bans.get(cid);
  return b && b.until > Date.now() ? b : null;
}
function banMinutesLeft(b) {
  return Math.max(1, Math.ceil((b.until - Date.now()) / 60000));
}

// ---------- পরিসংখ্যান ----------
function computeStats() {
  const topics = {};
  let online = 0;
  for (const s of io.sockets.sockets.values()) {
    online++;
    const st = s.data.state;
    if ((st === "queue" || st === "chat") && Array.isArray(s.data.topics)) {
      for (const tp of s.data.topics) topics[tp] = (topics[tp] || 0) + 1;
    }
  }
  return { online, chatting: partners.size, waiting: queue.length, topics };
}

let statsTimer = null;
function scheduleStats() {
  if (statsTimer) return;
  statsTimer = setTimeout(() => {
    statsTimer = null;
    io.emit("stats", computeStats());
  }, 1000);
}

// ---------- ম্যাচিং ----------
function cleanTopics(raw) {
  if (!Array.isArray(raw)) return [];
  return [...new Set(raw.filter((x) => typeof x === "string" && TOPICS.includes(x)))].slice(0, 5);
}

function removeFromQueue(socket) {
  queue = queue.filter((e) => e.socket.id !== socket.id);
}

function sharedTopics(a, b) {
  return a.topics.filter((tp) => b.topics.includes(tp));
}

function flexible(e, now) {
  return e.topics.length === 0 || now - e.since >= FALLBACK_MS;
}

function compatible(a, b, now) {
  if (sharedTopics(a, b).length > 0) return true;
  return flexible(a, now) && flexible(b, now);
}

function pair(a, b, opts = {}) {
  partners.set(a.id, b);
  partners.set(b.id, a);
  a.data.state = "chat";
  b.data.state = "chat";
  a.data.rematchWanted = null;
  b.data.rematchWanted = null;
  const payload = { topics: opts.topics || [], rematch: !!opts.rematch };
  a.emit("matched", payload);
  b.emit("matched", payload);
  scheduleStats();
}

function tryMatchEntry(e) {
  const now = Date.now();
  let best = null;
  let bestScore = -1;
  for (const o of queue) {
    if (o === e || !o.socket.connected) continue;
    if (!compatible(e, o, now)) continue;
    const score = sharedTopics(e, o).length;
    if (score > bestScore) {
      best = o;
      bestScore = score;
    }
  }
  if (!best) return false;
  queue = queue.filter((x) => x !== e && x !== best);
  pair(e.socket, best.socket, { topics: sharedTopics(e, best) });
  return true;
}

function sweepQueue() {
  queue = queue.filter((e) => e.socket.connected);
  for (const e of [...queue]) {
    if (queue.includes(e)) tryMatchEntry(e);
  }
}
setInterval(sweepQueue, 2000);

// চ্যাট শেষ করা; পার্টনার থাকলে তাকে ফেরত দেয়
function endChat(socket, reason) {
  removeFromQueue(socket);
  const partner = partners.get(socket.id);
  if (!partner) return null;
  partners.delete(socket.id);
  partners.delete(partner.id);
  partner.data.state = "ended";
  partner.data.lastPartner = { id: socket.id, at: Date.now() };
  partner.data.rematchWanted = null;
  partner.emit("partner_left", { reason });
  return partner;
}

function startSearch(socket, rawTopics) {
  const ban = getBan(socket.data.cid);
  if (ban) {
    socket.emit("banned", { minutes: banMinutesLeft(ban) });
    return;
  }
  endChat(socket, "next");
  const topics = cleanTopics(rawTopics);
  socket.data.topics = topics;
  socket.data.state = "queue";
  socket.data.lastPartner = null;
  socket.data.rematchWanted = null;
  const entry = { socket, topics, since: Date.now() };
  queue.push(entry);
  if (!tryMatchEntry(entry)) socket.emit("waiting");
  scheduleStats();
}

// ---------- অটো ব্যান ----------
function checkAutoBan(cid) {
  const m = reportsAgainst.get(cid);
  if (!m) return;
  const now = Date.now();
  for (const [k, tm] of m) if (now - tm > REPORT_WINDOW_MS) m.delete(k);
  if (m.size < REPORT_THRESHOLD) return;

  const prev = bans.get(cid);
  const level = prev ? Math.min(prev.level + 1, BAN_STEPS.length - 1) : 0;
  const b = { until: now + BAN_STEPS[level], level };
  bans.set(cid, b);
  reportsAgainst.delete(cid);
  console.log("BAN:", cid.slice(0, 8), "level=" + level, new Date().toISOString());

  for (const s of io.sockets.sockets.values()) {
    if (s.data.cid !== cid) continue;
    endChat(s, "banned");
    removeFromQueue(s);
    s.data.state = "idle";
    s.emit("banned", { minutes: banMinutesLeft(b) });
  }
  scheduleStats();
}

// পুরনো তথ্য পরিষ্কার
setInterval(() => {
  const now = Date.now();
  for (const [cid, m] of reportsAgainst) {
    for (const [k, tm] of m) if (now - tm > REPORT_WINDOW_MS) m.delete(k);
    if (m.size === 0) reportsAgainst.delete(cid);
  }
  for (const [cid, b] of bans) {
    if (b.until < now - 7 * 24 * 60 * 60 * 1000) bans.delete(cid);
  }
}, 10 * 60 * 1000);

const ALLOWED_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const REPORT_REASONS = ["spam", "abuse", "obscene", "scam", "other"];

// ---------- সকেট ----------
io.on("connection", (socket) => {
  const rawCid = socket.handshake.auth && socket.handshake.auth.cid;
  socket.data.cid = typeof rawCid === "string" && /^[A-Za-z0-9_-]{8,64}$/.test(rawCid) ? rawCid : "s_" + socket.id;
  socket.data.state = "idle";
  socket.data.topics = [];
  socket.data.lastPartner = null;
  socket.data.rematchWanted = null;

  socket.emit("stats", computeStats());
  scheduleStats();

  let timestamps = [];

  socket.on("find", (data) => startSearch(socket, data && data.topics));

  socket.on("message", (data, ack) => {
    if (typeof ack !== "function") ack = () => {};
    if (!data || typeof data.text !== "string" || typeof data.id !== "string") {
      return ack({ ok: false, reason: "invalid" });
    }
    const id = data.id.slice(0, 40);
    const text = data.text.trim().slice(0, 500);
    if (!text) return ack({ ok: false, reason: "invalid" });

    const partner = partners.get(socket.id);
    if (!partner) return ack({ ok: false, reason: "invalid" });

    // রেট লিমিট: ১০ সেকেন্ডে সর্বোচ্চ ৮টা মেসেজ
    const now = Date.now();
    timestamps = timestamps.filter((tm) => now - tm < 10000);
    if (timestamps.length >= 8) return ack({ ok: false, reason: "rate" });
    timestamps.push(now);

    const reason = isBlocked(text);
    if (reason) return ack({ ok: false, reason });

    const clean = maskProfanity(text);
    partner.emit("message", { id, text: clean });
    ack({ ok: true, text: clean });
  });

  socket.on("delivered", (id) => {
    const partner = partners.get(socket.id);
    if (partner && typeof id === "string") partner.emit("delivered", id.slice(0, 40));
  });

  socket.on("seen", (ids) => {
    const partner = partners.get(socket.id);
    if (!partner || !Array.isArray(ids)) return;
    const clean = ids.filter((x) => typeof x === "string").slice(0, 50).map((x) => x.slice(0, 40));
    if (clean.length) partner.emit("seen", clean);
  });

  socket.on("react", (data) => {
    const partner = partners.get(socket.id);
    if (!partner || !data || typeof data.id !== "string") return;
    const emoji = data.emoji === null ? null : data.emoji;
    if (emoji !== null && !ALLOWED_REACTIONS.includes(emoji)) return;
    partner.emit("react", { id: data.id.slice(0, 40), emoji });
  });

  socket.on("typing", () => {
    const partner = partners.get(socket.id);
    if (partner) partner.emit("typing");
  });

  // চ্যাট শেষ করা (শেষের প্যানেল দেখাবে, "আবার কথা বলতে চাই" সম্ভব)
  socket.on("end", () => {
    const partner = endChat(socket, "end");
    removeFromQueue(socket);
    if (partner) {
      socket.data.state = "ended";
      socket.data.lastPartner = { id: partner.id, at: Date.now() };
      socket.data.rematchWanted = null;
    } else {
      socket.data.state = "idle";
    }
    scheduleStats();
  });

  // হোমে ফেরা
  socket.on("leave", () => {
    endChat(socket, "left");
    removeFromQueue(socket);
    socket.data.state = "idle";
    socket.data.lastPartner = null;
    socket.data.rematchWanted = null;
    scheduleStats();
  });

  // "আবার কথা বলতে চাই"
  socket.on("rematch", () => {
    const lp = socket.data.lastPartner;
    const other = lp ? io.sockets.sockets.get(lp.id) : null;
    const now = Date.now();
    const ok =
      lp &&
      now - lp.at <= REMATCH_MS &&
      socket.data.state === "ended" &&
      other &&
      other.connected &&
      other.data.state === "ended" &&
      other.data.lastPartner &&
      other.data.lastPartner.id === socket.id &&
      now - other.data.lastPartner.at <= REMATCH_MS &&
      !getBan(socket.data.cid) &&
      !getBan(other.data.cid);
    if (!ok) return socket.emit("rematch_unavailable");

    if (other.data.rematchWanted === socket.id) {
      pair(socket, other, { rematch: true, topics: [] });
    } else {
      socket.data.rematchWanted = other.id;
      other.emit("rematch_requested");
      socket.emit("rematch_sent");
    }
  });

  // রিপোর্ট (কারণসহ)
  socket.on("report", (data) => {
    const partner = partners.get(socket.id);
    if (!partner) return;
    const reason = data && REPORT_REASONS.includes(data.reason) ? data.reason : "other";
    const targetCid = partner.data.cid;
    const reporterCid = socket.data.cid;
    console.log("REPORT:", targetCid.slice(0, 8), "reason=" + reason, new Date().toISOString());
    socket.emit("reported");
    if (targetCid === reporterCid) return;

    let m = reportsAgainst.get(targetCid);
    if (!m) {
      m = new Map();
      reportsAgainst.set(targetCid, m);
    }
    m.set(reporterCid, Date.now());
    checkAutoBan(targetCid);
  });

  socket.on("disconnect", () => {
    endChat(socket, "disconnect");
    removeFromQueue(socket);
    scheduleStats();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("MrCaptain is running: http://localhost:" + PORT));