/* Printable audit-friendly receipt. */
function generateReceipt() {
  const total = cartTotal();
  const now = new Date();
  const receipt = document.getElementById("receipt-document");
  const rows = currentRoom.items.map(item=>`
    <tr><td>${escapeText(item.name)}</td><td>${item.quantity}</td><td>${money(item.price)}</td><td>${escapeText(item.addedBy)}</td><td>${money(item.price*item.quantity)}</td></tr>
  `).join("");
  const memberNames = currentRoom.members.map(m=>escapeText(m.name)).join(", ");
  receipt.innerHTML = `
    <div class="receipt-head"><div><div class="receipt-brand">cartshare.</div><p class="receipt-subtitle">Shared shopping. Clear accounting.</p></div><div class="receipt-meta"><strong>GROUP SHOPPING RECEIPT</strong><br>Room: ${escapeText(currentRoom.name)}<br>Room code: ${currentRoom.code}<br>Generated: ${now.toLocaleString("en-IN")}</div></div>
    <h1>Shopping summary</h1><p class="receipt-subtitle">A transparent record of items added by your group.</p>
    <table class="receipt-table"><thead><tr><th>ITEM</th><th>QTY</th><th>UNIT PRICE</th><th>ADDED BY</th><th>AMOUNT</th></tr></thead><tbody>${rows || '<tr><td colspan="5">No items in this cart.</td></tr>'}</tbody></table>
    <div class="receipt-totals"><div><span>Total quantity</span><strong>${cartCount()}</strong></div><div><span>Subtotal</span><strong>${money(total)}</strong></div><div><span>Delivery</span><strong>FREE</strong></div><div class="receipt-grand"><span>Group total</span><strong>${money(total)}</strong></div></div>
    <div class="receipt-members"><strong>Room members</strong><br>${memberNames}<br><br><strong>Prepared by</strong><br>${escapeText(currentUser)}</div>
    <div class="receipt-footer">Thank you for shopping together with CartShare.</div>`;
  window.print();
}
