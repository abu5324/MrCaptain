const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static("public"));

// ---------- ফিল্টার ----------
const BN_DIGITS = { "০":"0","১":"1","২":"2","৩":"3","৪":"4","৫":"5","৬":"6","৭":"7","৮":"8","৯":"9" };

function normalize(text) {
  return text.replace(/[০-৯]/g, (d) => BN_DIGITS[d]).toLowerCase();
}

const BLOCKED_WORDS_EN = [
  "facebook", "fb", "insta", "instagram", "whatsapp", "telegram", "imo",
  "snapchat", "tiktok", "messenger", "discord", "youtube", "subscribe",
  "follow me", "inbox me", "bet", "betting", "casino", "jackpot", "1xbet",
  "lottery", "investment", "earn money", "bkash", "nagad", "rocket"
];
const BLOCKED_WORDS_BN = [
  "ফেসবুক", "ইনস্টাগ্রাম", "হোয়াটসঅ্যাপ", "টেলিগ্রাম", "ইমো",
  "বেটিং", "ক্যাসিনো", "জুয়া", "লটারি", "ইনবক্স", "বিকাশ", "নগদ"
];

function isBlocked(raw) {
  const text = normalize(raw);

  const digits = text.replace(/[^0-9]/g, "");
  if (digits.length >= 7) return "phone";

  if (/(https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|xyz|me|io|bd|info|link|ly|co|tv|app)\b)/i.test(text))
    return "link";

  if (/@\w{3,}/.test(text)) return "handle";

  for (const w of BLOCKED_WORDS_EN) {
    const re = new RegExp("\\b" + w + "\\b", "i");
    if (re.test(text)) return "content";
  }
  for (const w of BLOCKED_WORDS_BN) {
    if (text.includes(w)) return "content";
  }
  return null;
}

// ---------- ম্যাচিং ----------
let waiting = null;
const partners = new Map();

function broadcastOnline() {
  io.emit("online", io.engine.clientsCount);
}

function leaveChat(socket, notifyPartner = true) {
  if (waiting && waiting.id === socket.id) waiting = null;
  const partner = partners.get(socket.id);
  if (partner) {
    partners.delete(socket.id);
    partners.delete(partner.id);
    if (notifyPartner) partner.emit("partner_left");
  }
}

function findPartner(socket) {
  leaveChat(socket, true);
  if (waiting && waiting.id !== socket.id && waiting.connected) {
    const other = waiting;
    waiting = null;
    partners.set(socket.id, other);
    partners.set(other.id, socket);
    socket.emit("matched");
    other.emit("matched");
  } else {
    waiting = socket;
    socket.emit("waiting");
  }
}

const ALLOWED_REACTIONS = ["👍", "❤️", "😂", "😮", "😢", "🙏"];
const REPORT_REASONS = ["spam", "abuse", "obscene", "scam", "other"];

// ---------- সকেট ----------
io.on("connection", (socket) => {
  broadcastOnline();
  let timestamps = [];

  socket.on("find", () => findPartner(socket));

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
    timestamps = timestamps.filter((t) => now - t < 10000);
    if (timestamps.length >= 8) return ack({ ok: false, reason: "rate" });
    timestamps.push(now);

    const reason = isBlocked(text);
    if (reason) return ack({ ok: false, reason });

    partner.emit("message", { id, text });
    ack({ ok: true });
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

  socket.on("leave", () => leaveChat(socket, true));

  // রিপোর্ট (কারণসহ)
  socket.on("report", (data) => {
    const partner = partners.get(socket.id);
    if (!partner) return;
    const reason = data && REPORT_REASONS.includes(data.reason) ? data.reason : "other";
    console.log("REPORT:", partner.id, "reason=" + reason, new Date().toISOString());
    socket.emit("reported");
  });

  socket.on("disconnect", () => {
    leaveChat(socket, true);
    broadcastOnline();
  });
});

const PORT = process.env.PORT || 3000;
server.listen(PORT, () => console.log("MrCaptain is running: http://localhost:" + PORT));