/* Room activity log and members. */
function addRoomActivity(action, icon) {
  currentRoom.activities.unshift({id:makeId(),user:currentUser,action,icon,time:new Date().toISOString()});
  currentRoom.activities = currentRoom.activities.slice(0,40);
}
function relativeTime(dateString) {
  const date = new Date(dateString);
  const seconds = Math.max(0,Math.floor((Date.now()-date.getTime())/1000));
  if (seconds<60) return "Just now";
  if (seconds<3600) return `${Math.floor(seconds/60)} min ago`;
  if (seconds<86400) return `${Math.floor(seconds/3600)} hr ago`;
  return date.toLocaleDateString("en-IN",{day:"numeric",month:"short"});
}
function renderActivity() {
  const list = document.getElementById("activity-list");
  const empty = document.getElementById("activity-empty");
  const activities = currentRoom.activities || [];
  empty.classList.toggle("hidden",activities.length>0);
  list.innerHTML = activities.map(a=>`
    <div class="activity-entry"><span class="activity-entry-icon"><i class="bi ${escapeText(a.icon||"bi-dot")}"></i></span><div class="activity-entry-copy"><strong>${escapeText(a.user)}</strong> ${escapeText(a.action.replace(a.user,"").trim())}<small>${relativeTime(a.time)}</small></div></div>
  `).join("");
}
function renderMembers() {
  const members = currentRoom.members || [];
  document.getElementById("stat-members").textContent = members.length;
  document.getElementById("banner-member-count").textContent = `${members.length} member${members.length===1?"":"s"}`;
  document.getElementById("banner-members").innerHTML = members.slice(0,5).map((m,i)=>`<span class="avatar ${avatarClasses[i%avatarClasses.length]}" title="${escapeText(m.name)}">${escapeText(initials(m.name))}</span>`).join("");
  document.getElementById("members-list").innerHTML = members.map((m,i)=>`
    <article class="member-card"><span class="avatar ${avatarClasses[i%avatarClasses.length]}">${escapeText(initials(m.name))}</span><span class="member-card-copy"><strong>${escapeText(m.name)}${m.name===currentUser?" (you)":""}</strong><small>Joined ${new Date(m.joinedAt).toLocaleDateString("en-IN",{day:"numeric",month:"short",year:"numeric"})}</small></span><span class="member-role">${i===0?"Room creator":"Member"}</span></article>
  `).join("");
}
