/* Shared cart rendering and item actions. */
function addCartItem(name, price) {
  const item = {id:makeId(),name:name.trim(),price:Number(price),quantity:1,addedBy:currentUser,createdAt:new Date().toISOString()};
  currentRoom.items.push(item);
  addRoomActivity(`${currentUser} added ${item.name}`, "bi-plus-circle");
  persistRoom(currentRoom);
  renderApplication();
}
function updateQuantity(id, delta) {
  const item = currentRoom.items.find(i=>i.id===id);
  if (!item) return;
  if (item.quantity + delta <= 0) {
    removeCartItem(id);
    return;
  }
  item.quantity += delta;
  addRoomActivity(`${currentUser} updated ${item.name} quantity to ${item.quantity}`, "bi-arrow-repeat");
  persistRoom(currentRoom);
  renderApplication();
}
function removeCartItem(id) {
  const item = currentRoom.items.find(i=>i.id===id);
  if (!item) return;
  currentRoom.items = currentRoom.items.filter(i=>i.id!==id);
  addRoomActivity(`${currentUser} removed ${item.name}`, "bi-trash3");
  persistRoom(currentRoom);
  renderApplication();
}
function cartTotal() { return currentRoom.items.reduce((sum,item)=>sum + item.price*item.quantity,0); }
function cartCount() { return currentRoom.items.reduce((sum,item)=>sum + item.quantity,0); }
function renderCart() {
  const list = document.getElementById("cart-list");
  const empty = document.getElementById("cart-empty");
  const items = currentRoom.items || [];
  empty.classList.toggle("hidden",items.length>0);
  list.innerHTML = items.map(item => `
    <article class="cart-row">
      <div class="cart-product"><span class="product-copy"><strong>${escapeText(item.name)}</strong><small>Added by ${escapeText(item.addedBy)}</small></span></div>
      <strong class="row-price">${money(item.price*item.quantity)}</strong>
      <div class="quantity-control"><button type="button" data-cart-action="minus" data-id="${escapeText(item.id)}" aria-label="Decrease ${escapeText(item.name)} quantity"><i class="bi bi-dash"></i></button><span>${item.quantity}</span><button type="button" data-cart-action="plus" data-id="${escapeText(item.id)}" aria-label="Increase ${escapeText(item.name)} quantity"><i class="bi bi-plus"></i></button></div>
      <button type="button" class="remove-item" data-cart-action="remove" data-id="${escapeText(item.id)}" title="Remove item" aria-label="Remove ${escapeText(item.name)}"><i class="bi bi-trash3"></i></button>
    </article>`).join("");
  document.getElementById("cart-row-count").textContent = items.length;
  document.getElementById("cart-item-pill").textContent = `${cartCount()} item${cartCount()===1?"":"s"}`;
  document.getElementById("nav-cart-count").textContent = cartCount();
  document.getElementById("stat-items").textContent = cartCount();
  document.getElementById("stat-total").textContent = money(cartTotal());
  document.getElementById("summary-subtotal").textContent = money(cartTotal());
  document.getElementById("summary-total").textContent = money(cartTotal());
  const percent = Math.min(100,cartTotal()/DELIVERY_GOAL*100);
  document.getElementById("goal-progress").style.width = percent+"%";
  document.getElementById("goal-percent").textContent = Math.round(percent)+"%";
  const remaining = Math.max(0,DELIVERY_GOAL-cartTotal());
  document.getElementById("goal-message").textContent = remaining===0 ? "Your group has reached the shopping goal!" : `Add ${money(remaining)} more to reach the ₹1,500 group goal.`;
}
document.getElementById("cart-list").addEventListener("click",event=>{
  const button = event.target.closest("[data-cart-action]");
  if (!button) return;
  const id = button.dataset.id;
  const action = button.dataset.cartAction;
  if (action==="plus") updateQuantity(id,1);
  if (action==="minus") updateQuantity(id,-1);
  if (action==="remove") removeCartItem(id);
});
