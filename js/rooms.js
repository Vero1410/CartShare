/* Room creation, joining and membership. */
let currentRoom = null;
let currentUser = null;
const avatarClasses = ["avatar-green","avatar-lilac","avatar-peach","avatar-blue","avatar-rose"];

function createRoom(name, owner) {
  const code = makeRoomCode();
  const now = new Date().toISOString();
  const room = {
    code, name: name.trim(), createdAt: now, updatedAt: now,
    members: [{id:makeId(),name:owner,joinedAt:now}],
    items: [], activities: [{
      id:makeId(), user:owner, action:"created this shopping room", icon:"bi-house-add", time:now
    }]
  };
  saveRoomData(room);
  const directory = getRoomDirectory();
  directory[code] = {name:room.name, createdAt:now};
  saveRoomDirectory(directory);
  enterRoom(code, owner);
}
function joinRoom(code, user) {
  const normalized = code.trim().toUpperCase();
  const room = getRoomData(normalized);
  if (!room) { showToast("We couldn't find that room. Check the code."); return false; }
  if (!room.members.some(m => m.name.toLowerCase() === user.toLowerCase())) {
    room.members.push({id:makeId(),name:user,joinedAt:new Date().toISOString()});
    room.activities.unshift({id:makeId(),user,action:"joined the room",icon:"bi-person-plus",time:new Date().toISOString()});
    room.activities = room.activities.slice(0,40);
    persistRoom(room);
  }
  enterRoom(normalized,user);
  return true;
}
function enterRoom(code,user) {
  currentRoom = getRoomData(code);
  currentUser = user;
  saveSession({code,user});
  showApplication();
}
function persistRoom(room) {
  room.updatedAt = new Date().toISOString();
  saveRoomData(room);
}
function leaveRoom() {
  clearSession();
  currentRoom = null;
  currentUser = null;
  document.getElementById("app-shell").classList.add("hidden");
  document.getElementById("access-screen").classList.remove("hidden");
  document.getElementById("identity-form").reset();
  document.getElementById("room-action").classList.add("hidden");
  document.getElementById("create-room-form").classList.add("hidden");
  document.getElementById("join-room-form").classList.add("hidden");
}
function refreshCurrentRoom() {
  if (!currentRoom) return;
  const latest = getRoomData(currentRoom.code);
  if (latest) currentRoom = latest;
}
