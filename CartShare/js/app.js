/* CartShare application entry point and UI wiring. */
const accessScreen = document.getElementById("access-screen");
const appShell = document.getElementById("app-shell");
const roomAction = document.getElementById("room-action");
const createForm = document.getElementById("create-room-form");
const joinForm = document.getElementById("join-room-form");
let pendingUser = "";

document.getElementById("identity-form").addEventListener("submit",event=>{
  event.preventDefault();
  pendingUser = document.getElementById("user-name").value.trim();
  if (!pendingUser) return;
  showToast(`Welcome, ${pendingUser}. Choose your room.`);
  roomAction.classList.remove("hidden");
});
document.getElementById("show-create").addEventListener("click",()=>{
  if (!getPendingUser()) return;
  roomAction.classList.remove("hidden");
  createForm.classList.remove("hidden");
  joinForm.classList.add("hidden");
  document.getElementById("new-room-name").focus();
});
document.getElementById("show-join").addEventListener("click",()=>{
  if (!getPendingUser()) return;
  roomAction.classList.remove("hidden");
  joinForm.classList.remove("hidden");
  createForm.classList.add("hidden");
  document.getElementById("join-room-code").focus();
});
function getPendingUser() {
  pendingUser = document.getElementById("user-name").value.trim();
  if (!pendingUser) {
    document.getElementById("user-name").focus();
    showToast("Enter your name first.");
    return false;
  }
  return true;
}
createForm.addEventListener("submit",event=>{
  event.preventDefault();
  if (!getPendingUser()) return;
  const name = document.getElementById("new-room-name").value.trim();
  if (name) createRoom(name,pendingUser);
});
joinForm.addEventListener("submit",event=>{
  event.preventDefault();
  if (!getPendingUser()) return;
  joinRoom(document.getElementById("join-room-code").value,pendingUser);
});
document.getElementById("add-item-form").addEventListener("submit",event=>{
  event.preventDefault();
  const name = document.getElementById("item-name").value.trim();
  const price = Number(document.getElementById("item-price").value);
  if (!name || !Number.isFinite(price) || price<=0) { showToast("Enter a valid item name and price."); return; }
  addCartItem(name,price);
  event.target.reset();
  document.getElementById("item-name").focus();
});
document.getElementById("receipt-button").addEventListener("click",generateReceipt);
document.getElementById("copy-invite").addEventListener("click",copyRoomCode);
document.getElementById("header-invite").addEventListener("click",copyRoomCode);
document.getElementById("banner-code").addEventListener("click",copyRoomCode);
document.getElementById("members-invite").addEventListener("click",copyRoomCode);
document.getElementById("switch-room").addEventListener("click",leaveRoom);
document.getElementById("logout").addEventListener("click",leaveRoom);
async function copyRoomCode() {
  const text = currentRoom.code;
  try { await navigator.clipboard.writeText(text); showToast(`Room code ${text} copied.`); }
  catch { showToast(`Your room code is ${text}.`); }
}
function showApplication() {
  accessScreen.classList.add("hidden");
  appShell.classList.remove("hidden");
  renderApplication();
}
function renderApplication() {
  if (!currentRoom) return;
  document.getElementById("sidebar-room-name").textContent = currentRoom.name;
  document.getElementById("sidebar-room-code").textContent = "#"+currentRoom.code;
  document.getElementById("room-title").textContent = currentRoom.name;
  document.getElementById("banner-code").innerHTML = "#"+currentRoom.code+' <i class="bi bi-copy"></i>';
  document.getElementById("profile-name").textContent = currentUser;
  document.getElementById("profile-avatar").textContent = initials(currentUser);
  document.getElementById("header-avatar").textContent = initials(currentUser);
  renderCart();
  renderActivity();
  renderMembers();
}
function showSection(section) {
  const overview = document.getElementById("overview-section");
  const members = document.getElementById("members-section");
  const activity = document.getElementById("activity-section");
  const activeSection = section === "cart" ? "overview" : section;

  overview.classList.toggle("hidden", activeSection !== "overview");
  members.classList.toggle("hidden", activeSection !== "members");
  activity.classList.toggle("hidden", activeSection !== "activity");

  document.querySelectorAll(".side-link").forEach(link => {
    link.classList.toggle("active", link.dataset.section === section);
  });

  const breadcrumb = document.querySelector(".breadcrumb strong");
  const pageTitle = document.querySelector(".topbar h1");
  const subtitle = document.querySelector(".topbar-subtitle");
  const pageCopy = {
    overview: ["Overview", "Shopping, made simpler.", "A little organisation goes a long way."],
    cart: ["Shared cart", "Your shared shopping cart.", "Everything your group needs, in one place."],
    activity: ["Activity", "Room activity.", "A clear timeline of everything happening in your room."],
    members: ["Members", "Your shopping group.", "See everyone sharing this room."]
  }[section] || ["Overview", "Shopping, made simpler.", "A little organisation goes a long way."];
  breadcrumb.textContent = pageCopy[0];
  pageTitle.textContent = pageCopy[1];
  subtitle.textContent = pageCopy[2];

  if (section === "members") renderMembers();
  if (section === "activity") renderActivity();
  window.scrollTo({top: 0, behavior: "smooth"});
}
document.querySelectorAll(".side-link").forEach(link => link.addEventListener("click", event => {
  event.preventDefault();
  showSection(link.dataset.section);
}));
/* Same-origin tabs update when a room's localStorage record changes. */
window.addEventListener("storage",event=>{
  if (!currentRoom) return;
  if (event.key===roomStorageKey(currentRoom.code)) {
    refreshCurrentRoom();
    renderApplication();
    showToast("Your shared room was updated.");
  }
  if (event.key===DIRECTORY_KEY) {
    // Room directory changed in another tab; no page refresh needed.
  }
});
/* Restore this browser tab's saved session. */
(function init() {
  const session = getSession();
  if (session && session.code && session.user) {
    const room = getRoomData(session.code);
    if (room) {
      currentRoom = room;
      currentUser = session.user;
      showApplication();
      return;
    }
    clearSession();
  }
})();
