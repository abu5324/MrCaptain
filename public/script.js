// ---------- ক্লায়েন্ট আইডি (ব্যান চেনার জন্য, নাম বা তথ্য নয়) ----------
function getCid() {
  let id = null;
  try { id = localStorage.getItem("mc_cid"); } catch (e) {}
  if (!id || !/^[A-Za-z0-9_-]{8,64}$/.test(id)) {
    id = (window.crypto && crypto.randomUUID)
      ? crypto.randomUUID()
      : Date.now().toString(36) + Math.random().toString(36).slice(2, 12);
    try { localStorage.setItem("mc_cid", id); } catch (e) {}
  }
  return id;
}

const socket = io({ auth: { cid: getCid() } });

// ---------- ভাষা (বাংলা / English) ----------
const T = {
  bn: {
    tagline: "প্রোফাইল ছাড়াই অচেনা কারও সাথে কথা বলুন",
    stat_online: "🟢 অনলাইন",
    stat_chatting: "💬 চ্যাটে আছেন",
    stat_waiting: "⏳ অপেক্ষায়",
    topics_title: "🎯 পছন্দের টপিক (ঐচ্ছিক)",
    topics_hint: "সর্বোচ্চ ৩টি বাছুন। একই টপিকের কাউকে আগে খোঁজা হবে, না পেলে ১২ সেকেন্ড পর যে কারও সাথে যুক্ত হবেন। কিছু না বাছলে যে কারও সাথে যুক্ত হবেন।",
    tp_music: "🎵 গান",
    tp_sports: "🏏 খেলাধুলা",
    tp_movies: "🎬 মুভি/সিরিজ",
    tp_gaming: "🎮 গেমিং",
    tp_study: "📚 পড়াশোনা",
    tp_tech: "💻 প্রযুক্তি",
    tp_travel: "✈️ ভ্রমণ",
    tp_food: "🍔 খাবার",
    rules_title: "নিয়মাবলি",
    r1: "ফোন নাম্বার, সোশ্যাল মিডিয়া আইডি বা লিংক শেয়ার করা যাবে না",
    r2: "বিজ্ঞাপন, স্ক্যাম ও বেটিং সাইটের প্রচার নিষিদ্ধ",
    r3: "গালিগালাজ, হয়রানি ও অশ্লীল কথা বলা যাবে না",
    r4: "কেউ বিরক্ত করলে \"রিপোর্ট\" বাটন চাপুন",
    agree: "আমার বয়স ১৮ বছর বা তার বেশি এবং আমি নিয়মাবলি মেনে চলব",
    start: "চ্যাট শুরু করুন",
    founder: "প্রতিষ্ঠাতা ও সিইও",
    founder_name: "আবু বকর সিদ্দিক",
    st_searching: "কাউকে খোঁজা হচ্ছে...",
    st_waiting: "অপেক্ষা করুন...",
    st_connected: "🟢 সংযুক্ত",
    st_ended: "চ্যাট শেষ",
    st_disconnected: "সংযোগ বিচ্ছিন্ন",
    st_banned: "⛔ সাময়িক ব্যান",
    sys_searching: "অচেনা কাউকে খোঁজা হচ্ছে...",
    sys_matched: "আপনি একজন অচেনা কারও সাথে যুক্ত হয়েছেন। হাই বলুন! 👋",
    sys_common: "🎯 আপনাদের দুজনের পছন্দ মিলেছে: {topics}",
    sys_rematched: "🔁 আপনারা আবার যুক্ত হয়েছেন। কথা চালিয়ে যান!",
    sys_hint: "💡 রিঅ্যাকশন দিতে যেকোনো মেসেজে ক্লিক করুন",
    sys_banned: "⛔ বারবার রিপোর্ট হওয়ায় আপনাকে সাময়িকভাবে ব্যান করা হয়েছে। প্রায় {m} মিনিট পরে আবার চেষ্টা করুন।",
    sys_reported: "রিপোর্ট করা হয়েছে। ধন্যবাদ।",
    sys_reconnected: "সংযোগ ফিরে এসেছে। নতুন চ্যাট শুরু করতে \"পরের জন\" চাপুন।",
    tips_title: "🛡 নিরাপত্তা টিপস",
    tip1: "নিজের আসল নাম, ঠিকানা, স্কুল/অফিস বা ছবি শেয়ার করবেন না।",
    tip2: "কেউ টাকা, মোবাইল ব্যাংকিং নাম্বার বা ওটিপি চাইলে দেবেন না, এটা স্ক্যাম।",
    tip3: "অচেনা কারও সাথে দেখা করার প্রস্তাবে রাজি হবেন না।",
    tip4: "কেউ অস্বস্তিকর কথা বললে সাথে সাথে \"রিপোর্ট\" করে \"পরের জন\" চাপুন।",
    tip5: "কেউ নিজেকে ১৮ বছরের কম বয়সী বললে চ্যাট বন্ধ করে দিন।",
    tips_ok: "বুঝেছি",
    typing: "অপর পাশের জন লিখছে...",
    placeholder: "মেসেজ লিখুন...",
    send: "পাঠান",
    next: "⏭ পরের জন",
    report: "🚩 রিপোর্ট",
    stop: "⏹ শেষ করুন",
    end_note_me: "আপনি চ্যাট শেষ করেছেন।",
    end_note_end: "অপর পাশের জন চ্যাট শেষ করেছে।",
    end_note_next: "অপর পাশের জন নতুন কারও সাথে চলে গেছে।",
    end_note_left: "অপর পাশের জন চলে গেছে।",
    end_note_banned: "অপর পাশের জনকে সরিয়ে দেওয়া হয়েছে।",
    rematch: "🔁 আবার কথা বলতে চাই",
    rematch_sent: "⏳ অনুরোধ পাঠানো হয়েছে",
    rematch_accept: "✔ রাজি, আবার কথা বলি",
    rematch_incoming: "অপর পাশের জন আবার কথা বলতে চায়! 💛",
    rematch_unavail: "অনুরোধের সময় শেষ, অথবা অপর পাশের জন আর নেই।",
    new_chat: "⏭ নতুন চ্যাট",
    go_home: "🏠 হোম",
    report_title: "রিপোর্টের কারণ বাছাই করুন",
    rp_spam: "স্প্যাম / বিজ্ঞাপন",
    rp_abuse: "গালিগালাজ / হয়রানি",
    rp_obscene: "অশ্লীল কথা",
    rp_scam: "স্ক্যাম / বেটিং / যোগাযোগের তথ্য চাওয়া",
    rp_other: "অন্য কারণ",
    cancel: "বাতিল",
    snd_on: "সাউন্ড চালু",
    snd_off: "সাউন্ড বন্ধ",
    ms_pending: "পাঠানো হচ্ছে",
    ms_sent: "পাঠানো হয়েছে",
    ms_delivered: "পৌঁছেছে",
    ms_seen: "দেখেছে",
    w_phone: "⚠️ ফোন নাম্বার শেয়ার করা যাবে না",
    w_link: "⚠️ লিংক শেয়ার করা যাবে না",
    w_handle: "⚠️ সোশ্যাল মিডিয়া আইডি শেয়ার করা যাবে না",
    w_content: "⚠️ এই ধরনের কনটেন্ট শেয়ার করা যাবে না",
    w_rate: "⚠️ আস্তে আস্তে মেসেজ পাঠান",
    w_invalid: "⚠️ মেসেজ পাঠানো যায়নি",
  },
  en: {
    tagline: "Talk to a stranger, no profile needed",
    stat_online: "🟢 Online",
    stat_chatting: "💬 Chatting",
    stat_waiting: "⏳ Waiting",
    topics_title: "🎯 Favourite topics (optional)",
    topics_hint: "Pick up to 3. We look for someone with the same topic first; if nobody is found in 12 seconds you will be connected to anyone. Pick nothing to talk to anyone.",
    tp_music: "🎵 Music",
    tp_sports: "🏏 Sports",
    tp_movies: "🎬 Movies/Series",
    tp_gaming: "🎮 Gaming",
    tp_study: "📚 Study",
    tp_tech: "💻 Tech",
    tp_travel: "✈️ Travel",
    tp_food: "🍔 Food",
    rules_title: "Rules",
    r1: "Do not share phone numbers, social media IDs or links",
    r2: "No ads, scams or betting site promotion",
    r3: "No abuse, harassment or obscene talk",
    r4: "If someone bothers you, press the \"Report\" button",
    agree: "I am 18 years or older and I will follow the rules",
    start: "Start chat",
    founder: "Founder & CEO",
    founder_name: "Abu Bakar Siddique",
    st_searching: "Looking for someone...",
    st_waiting: "Please wait...",
    st_connected: "🟢 Connected",
    st_ended: "Chat ended",
    st_disconnected: "Disconnected",
    st_banned: "⛔ Temporarily banned",
    sys_searching: "Looking for a stranger...",
    sys_matched: "You are connected to a stranger. Say hi! 👋",
    sys_common: "🎯 You both like: {topics}",
    sys_rematched: "🔁 You are connected again. Carry on!",
    sys_hint: "💡 Tap any message to react",
    sys_banned: "⛔ You were temporarily banned after repeated reports. Try again in about {m} minutes.",
    sys_reported: "Reported. Thank you.",
    sys_reconnected: "Connection is back. Press \"Next\" to start a new chat.",
    tips_title: "🛡 Safety tips",
    tip1: "Never share your real name, address, school/workplace or photos.",
    tip2: "Never give money, mobile banking numbers or OTP codes. That is a scam.",
    tip3: "Do not agree to meet a stranger.",
    tip4: "If someone makes you uncomfortable, press \"Report\" and then \"Next\".",
    tip5: "If someone says they are under 18, end the chat.",
    tips_ok: "Got it",
    typing: "The other person is typing...",
    placeholder: "Type a message...",
    send: "Send",
    next: "⏭ Next",
    report: "🚩 Report",
    stop: "⏹ End",
    end_note_me: "You ended the chat.",
    end_note_end: "The other person ended the chat.",
    end_note_next: "The other person moved on to someone new.",
    end_note_left: "The other person has left.",
    end_note_banned: "The other person was removed.",
    rematch: "🔁 Talk again",
    rematch_sent: "⏳ Request sent",
    rematch_accept: "✔ Yes, talk again",
    rematch_incoming: "The other person wants to talk again! 💛",
    rematch_unavail: "The request time is over, or the other person is gone.",
    new_chat: "⏭ New chat",
    go_home: "🏠 Home",
    report_title: "Choose a reason to report",
    rp_spam: "Spam / advertising",
    rp_abuse: "Abuse / harassment",
    rp_obscene: "Obscene talk",
    rp_scam: "Scam / betting / asking for contact info",
    rp_other: "Other reason",
    cancel: "Cancel",
    snd_on: "Sound on",
    snd_off: "Sound off",
    ms_pending: "Sending",
    ms_sent: "Sent",
    ms_delivered: "Delivered",
    ms_seen: "Seen",
    w_phone: "⚠️ Phone numbers cannot be shared",
    w_link: "⚠️ Links cannot be shared",
    w_handle: "⚠️ Social media IDs cannot be shared",
    w_content: "⚠️ This kind of content cannot be shared",
    w_rate: "⚠️ Please slow down",
    w_invalid: "⚠️ Message could not be sent",
  },
};

const TOPICS = ["music", "sports", "movies", "gaming", "study", "tech", "travel", "food"];
const REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const STATUS_RANK = { pending: 0, sent: 1, delivered: 2, seen: 3 };
const REMATCH_MS = 90 * 1000;

let lang = localStorage.getItem("mc_lang") === "en" ? "en" : "bn";
let theme = localStorage.getItem("mc_theme") === "light" ? "light" : "dark";

function t(key) {
  return (T[lang] && T[lang][key]) || key;
}
function fmt(str, vars) {
  return str.replace(/\{(\w+)\}/g, (_, k) => (vars && vars[k] != null ? vars[k] : ""));
}
function topicLabel(k) {
  return t("tp_" + k);
}
function fmtTime(ts) {
  try {
    return new Date(ts).toLocaleTimeString(lang === "bn" ? "bn-BD" : "en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });
  } catch (e) {
    return "";
  }
}

function renderI18n(el) {
  let vars = {};
  if (el.dataset.vars) {
    try { vars = JSON.parse(el.dataset.vars); } catch (e) {}
  }
  if (el.dataset.keys) vars.topics = el.dataset.keys.split(",").map(topicLabel).join(", ");
  el.textContent = fmt(t(el.dataset.i18n), vars);
}

function setI18n(el, key, vars) {
  el.dataset.i18n = key;
  if (vars) el.dataset.vars = JSON.stringify(vars);
  else delete el.dataset.vars;
  renderI18n(el);
}

// ---------- এলিমেন্ট ----------
const home = document.getElementById("home");
const chat = document.getElementById("chat");
const chatBox = document.getElementById("chatBox");
const ageCheck = document.getElementById("ageCheck");
const startBtn = document.getElementById("startBtn");
const stOnline = document.getElementById("stOnline");
const stChatting = document.getElementById("stChatting");
const stWaiting = document.getElementById("stWaiting");
const chipsEl = document.getElementById("topicChips");
const statusEl = document.getElementById("status");
const messagesEl = document.getElementById("messages");
const typingEl = document.getElementById("typing");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const nextBtn = document.getElementById("nextBtn");
const reportBtn = document.getElementById("reportBtn");
const stopBtn = document.getElementById("stopBtn");
const soundBtn = document.getElementById("soundBtn");
const tipsBtn = document.getElementById("tipsBtn");
const emojiBtn = document.getElementById("emojiBtn");
const emojiPanel = document.getElementById("emojiPanel");
const reportModal = document.getElementById("reportModal");
const reportCancel = document.getElementById("reportCancel");
const tipsModal = document.getElementById("tipsModal");
const tipsOk = document.getElementById("tipsOk");
const endPanel = document.getElementById("endPanel");
const endNote = document.getElementById("endNote");
const endInfo = document.getElementById("endInfo");
const rematchBtn = document.getElementById("rematchBtn");
const newChatBtn = document.getElementById("newChatBtn");
const homeBtn = document.getElementById("homeBtn");

let connected = false;
let typingTimer = null;
let lastTypingSent = 0;
let msgs = {};        // id -> { el, textEl, statusEl, reactEl, status, reactions }
let pendingSeen = []; // দেখা হয়নি এমন মেসেজের id
let soundOn = localStorage.getItem("mc_sound") !== "off";
let selectedTopics = [];
let rematchAllowed = false;
let rematchState = "idle"; // idle | sent | incoming
let rematchInfoKey = null;
let rematchTimer = null;
let wasDisconnected = false;

// ---------- থিম ----------
function applyTheme() {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelectorAll(".theme-btn").forEach((b) => {
    b.textContent = theme === "dark" ? "☀️" : "🌙";
  });
  const m = document.querySelector('meta[name="theme-color"]');
  if (m) m.setAttribute("content", theme === "dark" ? "#07111f" : "#f4f7fb");
}

document.querySelectorAll(".theme-btn").forEach((b) => {
  b.addEventListener("click", () => {
    theme = theme === "dark" ? "light" : "dark";
    localStorage.setItem("mc_theme", theme);
    applyTheme();
  });
});

// ---------- ভাষা প্রয়োগ ----------
function renderSound() {
  soundBtn.textContent = soundOn ? "🔔" : "🔕";
  soundBtn.title = t(soundOn ? "snd_on" : "snd_off");
}

function applyLang() {
  document.documentElement.lang = lang;
  document.title = lang === "bn"
    ? "MrCaptain - অচেনা কারও সাথে কথা বলুন"
    : "MrCaptain - Talk to a stranger";
  document.querySelectorAll("[data-i18n]").forEach((el) => renderI18n(el));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.textContent = lang === "bn" ? "English" : "বাংলা";
  });
  document.querySelectorAll(".time[data-ts]").forEach((el) => {
    el.textContent = fmtTime(Number(el.dataset.ts));
  });
  Object.keys(msgs).forEach((id) => {
    if (msgs[id].statusEl) msgs[id].statusEl.title = t("ms_" + msgs[id].status);
  });
  renderSound();
}

document.querySelectorAll(".lang-btn").forEach((b) => {
  b.addEventListener("click", () => {
    lang = lang === "bn" ? "en" : "bn";
    localStorage.setItem("mc_lang", lang);
    applyLang();
  });
});

// ---------- টপিক বাছাই ----------
try {
  const saved = JSON.parse(localStorage.getItem("mc_topics") || "[]");
  if (Array.isArray(saved)) selectedTopics = saved.filter((x) => TOPICS.includes(x)).slice(0, 3);
} catch (e) {}

TOPICS.forEach((k) => {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "chip";
  b.dataset.topic = k;
  const label = document.createElement("span");
  label.dataset.i18n = "tp_" + k;
  const cnt = document.createElement("span");
  cnt.className = "chip-count";
  b.appendChild(label);
  b.appendChild(cnt);
  chipsEl.appendChild(b);
});

function renderChips() {
  chipsEl.querySelectorAll(".chip").forEach((b) => {
    b.classList.toggle("on", selectedTopics.includes(b.dataset.topic));
  });
}

chipsEl.addEventListener("click", (e) => {
  const b = e.target.closest(".chip");
  if (!b) return;
  const k = b.dataset.topic;
  if (selectedTopics.includes(k)) {
    selectedTopics = selectedTopics.filter((x) => x !== k);
  } else {
    if (selectedTopics.length >= 3) selectedTopics.shift();
    selectedTopics.push(k);
  }
  localStorage.setItem("mc_topics", JSON.stringify(selectedTopics));
  renderChips();
});

// ---------- সাউন্ড ----------
let audioCtx = null;

function getAudio() {
  if (!audioCtx) {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (AC) audioCtx = new AC();
  }
  if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
  return audioCtx;
}

function beep(freq, duration) {
  if (!soundOn) return;
  const c = getAudio();
  if (!c) return;
  const osc = c.createOscillator();
  const gain = c.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0.0001, c.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.15, c.currentTime + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + duration);
  osc.connect(gain);
  gain.connect(c.destination);
  osc.start();
  osc.stop(c.currentTime + duration + 0.02);
}

function soundMessage() { beep(880, 0.12); }
function soundMatched() {
  beep(660, 0.12);
  setTimeout(() => beep(990, 0.16), 140);
}

soundBtn.addEventListener("click", () => {
  soundOn = !soundOn;
  localStorage.setItem("mc_sound", soundOn ? "on" : "off");
  renderSound();
  if (soundOn) soundMessage();
});

// ---------- ইমোজি পিকার ----------
const EMOJIS = [
  "😀","😁","😂","🤣","😊","😍","😘","😎",
  "🤔","😅","😢","😭","😡","😮","😴","🙄",
  "😉","🥰","😇","🤗","😜","🥺","😬","🤝",
  "👍","👎","👏","🙏","💪","🙌","👋","🔥",
  "❤️","💔","🎉","🌹","☕","🍕","⚽","🎵",
  "🌙","⭐","🌧️","☀️","🎮","📚","✈️","🏏"
];

EMOJIS.forEach((e) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = e;
  emojiPanel.appendChild(b);
});

function insertAtCursor(s) {
  const start = msgInput.selectionStart != null ? msgInput.selectionStart : msgInput.value.length;
  const end = msgInput.selectionEnd != null ? msgInput.selectionEnd : start;
  const v = msgInput.value;
  if (v.length - (end - start) + s.length > 500) return;
  msgInput.value = v.slice(0, start) + s + v.slice(end);
  const pos = start + s.length;
  msgInput.setSelectionRange(pos, pos);
  msgInput.focus();
}

emojiBtn.addEventListener("click", (ev) => {
  ev.stopPropagation();
  emojiPanel.classList.toggle("hidden");
});
emojiPanel.addEventListener("click", (ev) => {
  ev.stopPropagation();
  const b = ev.target.closest("button");
  if (b) insertAtCursor(b.textContent);
});
document.addEventListener("click", () => emojiPanel.classList.add("hidden"));

// ---------- রিপোর্ট ----------
reportBtn.addEventListener("click", () => {
  if (connected) reportModal.classList.remove("hidden");
});
reportCancel.addEventListener("click", () => reportModal.classList.add("hidden"));
reportModal.addEventListener("click", (e) => {
  if (e.target === reportModal) {
    reportModal.classList.add("hidden");
    return;
  }
  const b = e.target.closest("[data-reason]");
  if (b) {
    socket.emit("report", { reason: b.dataset.reason });
    reportModal.classList.add("hidden");
  }
});

// ---------- নিরাপত্তা টিপস ----------
let tipsAfter = null;

function tipsSeen() {
  try { return localStorage.getItem("mc_tips_seen") === "1"; } catch (e) { return false; }
}

function showTips(after) {
  tipsAfter = after || null;
  tipsModal.classList.remove("hidden");
}

function closeTips() {
  tipsModal.classList.add("hidden");
  try { localStorage.setItem("mc_tips_seen", "1"); } catch (e) {}
  const f = tipsAfter;
  tipsAfter = null;
  if (f) f();
}

tipsOk.addEventListener("click", closeTips);
tipsModal.addEventListener("click", (e) => {
  if (e.target === tipsModal) closeTips();
});
tipsBtn.addEventListener("click", () => showTips(null));

// ---------- মেসেজ দেখানো ----------
function setStatusText(key) {
  setI18n(statusEl, key);
}

function makeId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function addSystem(key, vars, topicKeys) {
  const div = document.createElement("div");
  div.className = "msg system";
  if (topicKeys && topicKeys.length) div.dataset.keys = topicKeys.join(",");
  setI18n(div, key, vars);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addWarn(key) {
  const div = document.createElement("div");
  div.className = "msg warn";
  setI18n(div, key);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addChatMessage(id, text, mine) {
  const ts = Date.now();
  const div = document.createElement("div");
  div.className = "msg " + (mine ? "me" : "them");
  div.dataset.id = id;

  const textEl = document.createElement("div");
  textEl.className = "text";
  textEl.textContent = text; // textContent ব্যবহার করায় নিরাপদ

  const reactEl = document.createElement("div");
  reactEl.className = "reactions";

  const meta = document.createElement("div");
  meta.className = "meta";
  const timeEl = document.createElement("span");
  timeEl.className = "time";
  timeEl.dataset.ts = String(ts);
  timeEl.textContent = fmtTime(ts);
  meta.appendChild(timeEl);

  let statusElement = null;
  if (mine) {
    statusElement = document.createElement("span");
    statusElement.className = "status";
    meta.appendChild(statusElement);
  }

  div.appendChild(textEl);
  div.appendChild(reactEl);
  div.appendChild(meta);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  msgs[id] = {
    el: div,
    textEl,
    statusEl: statusElement,
    reactEl,
    status: "pending",
    reactions: { me: null, them: null },
  };
  if (mine) renderStatus(id);
}

// ---------- টিক চিহ্ন (WhatsApp স্টাইল) ----------
function tickSvg(count) {
  const NS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", count === 2 ? "0 0 17 11" : "0 0 12 11");
  svg.setAttribute("width", count === 2 ? "17" : "12");
  svg.setAttribute("height", "11");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "1.8");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  const paths = count === 2
    ? ["M1 6l3.5 3.5L11 2", "M6 6l3.5 3.5L16 2"]
    : ["M1 6l3.5 3.5L11 2"];
  paths.forEach((d) => {
    const p = document.createElementNS(NS, "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
  });
  return svg;
}

function renderStatus(id) {
  const m = msgs[id];
  if (!m || !m.statusEl) return;
  m.statusEl.className = "status " + m.status;
  m.statusEl.innerHTML = "";
  m.statusEl.title = t("ms_" + m.status);
  if (m.status === "pending") {
    m.statusEl.textContent = "🕓";
  } else {
    m.statusEl.appendChild(tickSvg(m.status === "sent" ? 1 : 2));
  }
}

function updateStatus(id, status) {
  const m = msgs[id];
  if (!m || !m.statusEl) return;
  if (STATUS_RANK[status] > STATUS_RANK[m.status]) {
    m.status = status;
    renderStatus(id);
  }
}

function renderReactions(id) {
  const m = msgs[id];
  if (!m) return;
  m.reactEl.textContent = [m.reactions.them, m.reactions.me].filter(Boolean).join(" ");
}

// ---------- কানেকশন অবস্থা ----------
function setConnected(state) {
  connected = state;
  msgInput.disabled = !state;
  sendBtn.disabled = !state;
  emojiBtn.disabled = !state;
  reportBtn.disabled = !state;
  if (!state) emojiPanel.classList.add("hidden");
  if (state) msgInput.focus();
}

function resetChat() {
  messagesEl.innerHTML = "";
  msgs = {};
  pendingSeen = [];
  typingEl.classList.add("hidden");
  emojiPanel.classList.add("hidden");
  reportModal.classList.add("hidden");
}

// ---------- চ্যাট শেষের প্যানেল ও "আবার কথা বলতে চাই" ----------
function renderRematch() {
  rematchBtn.classList.toggle("hidden", !rematchAllowed);
  if (rematchState === "sent") {
    setI18n(rematchBtn, "rematch_sent");
    rematchBtn.disabled = true;
  } else if (rematchState === "incoming") {
    setI18n(rematchBtn, "rematch_accept");
    rematchBtn.disabled = false;
  } else {
    setI18n(rematchBtn, "rematch");
    rematchBtn.disabled = false;
  }
  if (rematchInfoKey) {
    setI18n(endInfo, rematchInfoKey);
    endInfo.classList.remove("hidden");
  } else {
    endInfo.classList.add("hidden");
  }
}

function showEnded(noteKey, canRematch) {
  setConnected(false);
  closePickers();
  reportModal.classList.add("hidden");
  typingEl.classList.add("hidden");
  setStatusText("st_ended");
  setI18n(endNote, noteKey);

  rematchState = "idle";
  rematchInfoKey = null;
  rematchAllowed = !!canRematch;
  clearTimeout(rematchTimer);
  if (canRematch) {
    rematchTimer = setTimeout(() => {
      rematchAllowed = false;
      rematchState = "idle";
      rematchInfoKey = null;
      renderRematch();
    }, REMATCH_MS);
  }
  renderRematch();

  chatBox.classList.add("ended");
  endPanel.classList.remove("hidden");
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function hideEnded() {
  clearTimeout(rematchTimer);
  chatBox.classList.remove("ended");
  endPanel.classList.add("hidden");
}

rematchBtn.addEventListener("click", () => {
  socket.emit("rematch");
  if (rematchState === "idle") {
    rematchState = "sent";
    renderRematch();
  }
});

newChatBtn.addEventListener("click", () => startSearch());

function goHome() {
  socket.emit("leave");
  setConnected(false);
  hideEnded();
  resetChat();
  chat.classList.add("hidden");
  home.classList.remove("hidden");
}
homeBtn.addEventListener("click", goHome);

// ---------- চ্যাট শুরু ----------
function startSearch() {
  hideEnded();
  resetChat();
  setConnected(false);
  setStatusText("st_searching");
  addSystem("sys_searching");
  socket.emit("find", { topics: selectedTopics });
}

function enterChat() {
  getAudio(); // ব্রাউজারে সাউন্ড চালুর অনুমতি
  home.classList.add("hidden");
  chat.classList.remove("hidden");
  startSearch();
}

// ---------- বাটন ----------
ageCheck.addEventListener("change", () => {
  startBtn.disabled = !ageCheck.checked;
});

startBtn.addEventListener("click", () => {
  if (!tipsSeen()) showTips(enterChat);
  else enterChat();
});

nextBtn.addEventListener("click", startSearch);

stopBtn.addEventListener("click", () => {
  if (connected) {
    socket.emit("end");
    showEnded("end_note_me", true);
  } else {
    goHome();
  }
});

function sendMessage() {
  const text = msgInput.value.trim();
  if (!text || !connected) return;
  const id = makeId();
  addChatMessage(id, text, true);
  msgInput.value = "";

  socket.emit("message", { id, text }, (res) => {
    if (res && res.ok) {
      updateStatus(id, "sent");
      const m = msgs[id];
      if (m && typeof res.text === "string" && res.text !== text) m.textEl.textContent = res.text;
    } else {
      const m = msgs[id];
      if (m) { m.el.remove(); delete msgs[id]; }
      addWarn("w_" + ((res && res.reason) || "invalid"));
    }
  });
}

sendBtn.addEventListener("click", sendMessage);
msgInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") sendMessage();
});
msgInput.addEventListener("input", () => {
  const now = Date.now();
  if (connected && now - lastTypingSent > 1500) {
    socket.emit("typing");
    lastTypingSent = now;
  }
});

// ---------- মেসেজে রিঅ্যাকশন ----------
function closePickers() {
  messagesEl.querySelectorAll(".picker").forEach((p) => p.remove());
}

function openPicker(bubble) {
  const picker = document.createElement("div");
  picker.className = "picker";
  REACTIONS.forEach((emoji) => {
    const b = document.createElement("button");
    b.type = "button";
    b.textContent = emoji;
    b.dataset.emoji = emoji;
    picker.appendChild(b);
  });
  bubble.appendChild(picker);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function sendReaction(id, emoji) {
  const m = msgs[id];
  if (!m || !connected) return;
  const next = m.reactions.me === emoji ? null : emoji; // একই ইমোজি আবার চাপলে সরে যাবে
  m.reactions.me = next;
  renderReactions(id);
  socket.emit("react", { id, emoji: next });
}

messagesEl.addEventListener("click", (e) => {
  const btn = e.target.closest(".picker button");
  const bubble = e.target.closest(".msg[data-id]");
  if (btn && bubble) {
    sendReaction(bubble.dataset.id, btn.dataset.emoji);
    closePickers();
    return;
  }
  const alreadyOpen = bubble && bubble.querySelector(".picker");
  closePickers();
  if (bubble && !alreadyOpen && connected) openPicker(bubble);
});

// ---------- Seen লজিক ----------
function pageIsActive() {
  return document.visibilityState === "visible" && document.hasFocus();
}

function flushSeen() {
  if (connected && pendingSeen.length && pageIsActive()) {
    socket.emit("seen", pendingSeen);
    pendingSeen = [];
  }
}

window.addEventListener("focus", flushSeen);
document.addEventListener("visibilitychange", flushSeen);

// ---------- সার্ভার থেকে আসা ইভেন্ট ----------
socket.on("stats", (s) => {
  stOnline.textContent = s.online;
  stChatting.textContent = s.chatting;
  stWaiting.textContent = s.waiting;
  chipsEl.querySelectorAll(".chip").forEach((b) => {
    const n = (s.topics && s.topics[b.dataset.topic]) || 0;
    b.querySelector(".chip-count").textContent = n > 0 ? String(n) : "";
  });
});

socket.on("waiting", () => setStatusText("st_waiting"));

socket.on("matched", (info) => {
  info = info || {};
  hideEnded();
  if (info.rematch) {
    pendingSeen = [];
    addSystem("sys_rematched");
  } else {
    resetChat();
    addSystem("sys_matched");
    if (info.topics && info.topics.length) addSystem("sys_common", null, info.topics);
    addSystem("sys_hint");
  }
  setStatusText("st_connected");
  setConnected(true);
  soundMatched();
});

socket.on("message", ({ id, text }) => {
  typingEl.classList.add("hidden");
  addChatMessage(id, text, false);
  socket.emit("delivered", id);
  pendingSeen.push(id);
  flushSeen();
  soundMessage();
});

socket.on("delivered", (id) => updateStatus(id, "delivered"));

socket.on("seen", (ids) => ids.forEach((id) => updateStatus(id, "seen")));

socket.on("react", ({ id, emoji }) => {
  const m = msgs[id];
  if (!m) return;
  m.reactions.them = emoji;
  renderReactions(id);
});

socket.on("typing", () => {
  typingEl.classList.remove("hidden");
  messagesEl.scrollTop = messagesEl.scrollHeight;
  clearTimeout(typingTimer);
  typingTimer = setTimeout(() => typingEl.classList.add("hidden"), 2000);
});

socket.on("partner_left", (info) => {
  const reason = info && info.reason;
  const noteMap = { end: "end_note_end", next: "end_note_next", banned: "end_note_banned" };
  showEnded(noteMap[reason] || "end_note_left", reason === "end");
});

socket.on("rematch_requested", () => {
  if (!chatBox.classList.contains("ended") || !rematchAllowed) return;
  rematchState = "incoming";
  rematchInfoKey = "rematch_incoming";
  renderRematch();
  soundMessage();
});

socket.on("rematch_unavailable", () => {
  rematchAllowed = false;
  rematchState = "idle";
  rematchInfoKey = "rematch_unavail";
  renderRematch();
});

socket.on("banned", ({ minutes }) => {
  setConnected(false);
  hideEnded();
  typingEl.classList.add("hidden");
  setStatusText("st_banned");
  addSystem("sys_banned", { m: minutes });
});

socket.on("reported", () => addSystem("sys_reported"));

socket.on("disconnect", () => {
  wasDisconnected = true;
  setConnected(false);
  setStatusText("st_disconnected");
});

socket.on("connect", () => {
  if (!wasDisconnected) return;
  wasDisconnected = false;
  if (!chat.classList.contains("hidden")) {
    hideEnded();
    setConnected(false);
    setStatusText("st_ended");
    addSystem("sys_reconnected");
  }
});

// ---------- শুরুতে ----------
renderChips();
applyTheme();
applyLang();