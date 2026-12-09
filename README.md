# CartShare

**CartShare** is a responsive collaborative shopping-list web application. Groups can create a room, join with a room code, build a shared cart, see room activity, track a shopping threshold, and print an itemised group receipt.

## Features

- Name-based demo access.
- Create a room with a generated unique room code.
- Join an existing room using its code.
- Shared shopping cart with add, remove, and quantity controls.
- Item attribution: each item records who added it.
- Group total, item count, member list, and delivery-goal progress.
- Room activity timeline.
- LocalStorage persistence.
- Cross-tab synchronization through the browser `storage` event.
- Printable receipt with item, quantity, unit price, contributor, subtotal, delivery, and group total.
- Responsive desktop, tablet, and mobile layouts.

## Tech stack

- HTML5
- CSS3 (Flexbox, Grid, media queries)
- Bootstrap 5 CSS and Bootstrap Icons
- Vanilla JavaScript
- Browser LocalStorage and Storage Events
- JavaScript Print API and CSS print media rules

## Run locally

1. Download and extract the ZIP.
2. Open the `CartShare` folder in VS Code.
3. Install the **Live Server** extension (or use another static local server).
4. Right-click `index.html` and choose **Open with Live Server**.

You can also serve the folder with Python:

```bash
python -m http.server 5500
```

Then visit `http://localhost:5500`.

## Test collaboration

1. Open the app in one browser tab.
2. Enter a name and create a room.
3. Copy the room code.
4. Open the same local URL in another tab in the **same browser profile**.
5. Enter a different name and join using the copied code.
6. Add or update cart items in either tab. The other tab receives updates through the browser `storage` event.

> Important: this is a frontend-only classroom simulation. LocalStorage synchronizes tabs/windows that share the same browser origin and browser profile. It does not provide internet-based, cross-device collaboration. For multi-device production collaboration, connect a backend and real-time service (for example, Firebase or a WebSocket server).

## Folder structure

```text
CartShare/
├── index.html
├── css/
│   ├── style.css
│   └── responsive.css
├── js/
│   ├── app.js
│   ├── storage.js
│   ├── rooms.js
│   ├── cart.js
│   ├── activity.js
│   └── receipt.js
├── assets/
└── README.md
```

## Notes

- The free-delivery goal is set to ₹1,500 in `js/storage.js` (`DELIVERY_GOAL`).
- Room and cart data are stored in the browser. Clearing site data removes the demo rooms.
- The name-based access screen is not secure authentication. Do not use real personal or payment information.
- External fonts and Bootstrap Icons are loaded from CDNs, so an internet connection is needed for those assets.
