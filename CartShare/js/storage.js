/* CartShare storage helpers. LocalStorage is shared between tabs on the same origin. */
const STORAGE_PREFIX = "cartshare_v2_";
const DIRECTORY_KEY = STORAGE_PREFIX + "rooms";
const SESSION_KEY = STORAGE_PREFIX + "session";
const DELIVERY_GOAL = 1500;

function readJSON(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch (error) { console.warn("Storage read failed:", error); return fallback; }
}
function writeJSON(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); return true; }
  catch (error) { showToast("Could not save data. Browser storage may be full."); return false; }
}
function roomStorageKey(code) { return STORAGE_PREFIX + "room_" + code; }
function getRoomDirectory() { return readJSON(DIRECTORY_KEY, {}); }
function saveRoomDirectory(directory) { writeJSON(DIRECTORY_KEY, directory); }
function getRoomData(code) { return readJSON(roomStorageKey(code), null); }
function saveRoomData(room) { writeJSON(roomStorageKey(room.code), room); }
function saveSession(session) { writeJSON(SESSION_KEY, session); }
function getSession() { return readJSON(SESSION_KEY, null); }
function clearSession() { localStorage.removeItem(SESSION_KEY); }
function makeId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function makeRoomCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code;
  const directory = getRoomDirectory();
  do {
    code = "CS" + Array.from({length:4}, () => chars[Math.floor(Math.random()*chars.length)]).join("");
  } while (directory[code]);
  return code;
}
function showToast(message) {
  const region = document.getElementById("toast-region");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.innerHTML = '<i class="bi bi-check-circle-fill"></i>' + escapeText(message);
  region.appendChild(toast);
  setTimeout(() => toast.remove(), 2800);
}
function escapeText(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function money(value) {
  return new Intl.NumberFormat("en-IN", {style:"currency",currency:"INR",maximumFractionDigits:2}).format(Number(value)||0);
}
function initials(name) {
  return String(name || "?").trim().split(/\s+/).slice(0,2).map(part=>part[0]).join("").toUpperCase();
}
