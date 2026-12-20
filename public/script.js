const socket = io();

// ---------- ভাষা (বাংলা / English) ----------
const T = {
  bn: {
    tagline: "প্রোফাইল ছাড়াই অচেনা কারও সাথে কথা বলুন",
    online: "🟢 অনলাইন:",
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
    sys_searching: "অচেনা কাউকে খোঁজা হচ্ছে...",
    sys_matched: "আপনি একজন অচেনা কারও সাথে যুক্ত হয়েছেন। হাই বলুন! 👋",
    sys_hint: "💡 রিঅ্যাকশন দিতে যেকোনো মেসেজে ক্লিক করুন",
    sys_left: "অপর পাশের জন চলে গেছে। \"পরের জন\" চেপে নতুন কারও সাথে কথা বলুন।",
    sys_reported: "রিপোর্ট করা হয়েছে। ধন্যবাদ।",
    typing: "অপর পাশের জন লিখছে...",
    placeholder: "মেসেজ লিখুন...",
    send: "পাঠান",
    next: "⏭ পরের জন",
    report: "🚩 রিপোর্ট",
    stop: "⏹ বন্ধ করুন",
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
    online: "🟢 Online:",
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
    sys_searching: "Looking for a stranger...",
    sys_matched: "You are connected to a stranger. Say hi! 👋",
    sys_hint: "💡 Tap any message to react",
    sys_left: "The other person has left. Press \"Next\" to talk to someone new.",
    sys_reported: "Reported. Thank you.",
    typing: "The other person is typing...",
    placeholder: "Type a message...",
    send: "Send",
    next: "⏭ Next",
    report: "🚩 Report",
    stop: "⏹ Stop",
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

let lang = localStorage.getItem("mc_lang") === "en" ? "en" : "bn";

function t(key) {
  return (T[lang] && T[lang][key]) || key;
}

// ---------- এলিমেন্ট ----------
const home = document.getElementById("home");
const chat = document.getElementById("chat");
const ageCheck = document.getElementById("ageCheck");
const startBtn = document.getElementById("startBtn");
const onlineCount = document.getElementById("onlineCount");
const statusEl = document.getElementById("status");
const messagesEl = document.getElementById("messages");
const typingEl = document.getElementById("typing");
const msgInput = document.getElementById("msgInput");
const sendBtn = document.getElementById("sendBtn");
const nextBtn = document.getElementById("nextBtn");
const reportBtn = document.getElementById("reportBtn");
const stopBtn = document.getElementById("stopBtn");
const soundBtn = document.getElementById("soundBtn");
const emojiBtn = document.getElementById("emojiBtn");
const emojiPanel = document.getElementById("emojiPanel");
const reportModal = document.getElementById("reportModal");
const reportCancel = document.getElementById("reportCancel");

const REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const STATUS_RANK = { pending: 0, sent: 1, delivered: 2, seen: 3 };

let connected = false;
let typingTimer = null;
let lastTypingSent = 0;
let msgs = {};        // id -> { el, statusEl, reactEl, status, reactions }
let pendingSeen = []; // দেখা হয়নি এমন মেসেজের id
let soundOn = localStorage.getItem("mc_sound") !== "off";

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
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.placeholder = t(el.dataset.i18nPh);
  });
  document.querySelectorAll(".lang-btn").forEach((b) => {
    b.textContent = lang === "bn" ? "English" : "বাংলা";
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

// ---------- মেসেজ দেখানো ----------
function setStatusText(key) {
  statusEl.dataset.i18n = key;
  statusEl.textContent = t(key);
}

function makeId() {
  if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 10);
}

function addSystem(key) {
  const div = document.createElement("div");
  div.className = "msg system";
  div.dataset.i18n = key;
  div.textContent = t(key);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addWarn(key) {
  const div = document.createElement("div");
  div.className = "msg warn";
  div.dataset.i18n = key;
  div.textContent = t(key);
  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addChatMessage(id, text, mine) {
  const div = document.createElement("div");
  div.className = "msg " + (mine ? "me" : "them");
  div.dataset.id = id;

  const textEl = document.createElement("div");
  textEl.className = "text";
  textEl.textContent = text; // textContent ব্যবহার করায় নিরাপদ

  const reactEl = document.createElement("div");
  reactEl.className = "reactions";

  div.appendChild(textEl);
  div.appendChild(reactEl);

  let statusElement = null;
  if (mine) {
    const meta = document.createElement("div");
    meta.className = "meta";
    statusElement = document.createElement("span");
    statusElement.className = "status";
    meta.appendChild(statusElement);
    div.appendChild(meta);
  }

  messagesEl.appendChild(div);
  messagesEl.scrollTop = messagesEl.scrollHeight;

  msgs[id] = {
    el: div,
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

function startSearch() {
  resetChat();
  setConnected(false);
  setStatusText("st_searching");
  addSystem("sys_searching");
  socket.emit("find");
}

// ---------- বাটন ----------
ageCheck.addEventListener("change", () => {
  startBtn.disabled = !ageCheck.checked;
});

startBtn.addEventListener("click", () => {
  getAudio(); // ব্রাউজারে সাউন্ড চালুর অনুমতি
  home.classList.add("hidden");
  chat.classList.remove("hidden");
  startSearch();
});

nextBtn.addEventListener("click", startSearch);

stopBtn.addEventListener("click", () => {
  socket.emit("leave");
  setConnected(false);
  resetChat();
  chat.classList.add("hidden");
  home.classList.remove("hidden");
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
socket.on("online", (n) => (onlineCount.textContent = n));

socket.on("waiting", () => setStatusText("st_waiting"));

socket.on("matched", () => {
  resetChat();
  addSystem("sys_matched");
  addSystem("sys_hint");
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

socket.on("partner_left", () => {
  setConnected(false);
  closePickers();
  reportModal.classList.add("hidden");
  typingEl.classList.add("hidden");
  setStatusText("st_ended");
  addSystem("sys_left");
});

socket.on("reported", () => addSystem("sys_reported"));

socket.on("disconnect", () => {
  setConnected(false);
  setStatusText("st_disconnected");
});

// প্রথমবার লোড হলে ভাষা প্রয়োগ
applyLang();