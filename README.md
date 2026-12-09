# CartShare – Collaborative Shopping Ecosystem

A collaborative shopping platform designed to make group shopping easier, more organized, and transparent.

CartShare allows people living or working together to coordinate shopping through shared rooms, collaborative shopping lists, activity tracking, and printable group receipts.

## 📌 Project Overview

In shared environments such as college hostels, shared apartments, offices, and travel groups, coordinating purchases can become confusing. People often depend on messaging applications or spreadsheets, which can lead to missed items, duplicate purchases, and poor expense coordination.

**CartShare** addresses this problem by providing a centralized interface where group members can organize their shopping activities and manage a shared shopping cart.

## ✨ Key Features

- **User Interface:** Simple and responsive interface for navigating the application.
- **Room Management:** Create or join shopping rooms using unique room codes.
- **Shared Shopping Cart:** Add and remove shopping items from a common cart.
- **Activity Tracking:** View a record of shopping activities performed by group members.
- **Printable Group Receipt:** Generate a structured receipt for the group's shopping list.
- **Data Persistence:** Store application data using browser LocalStorage.
- **Cross-Tab Synchronization:** Synchronize updates across tabs in the same browser profile.
- **Responsive Design:** Layout adapts to desktop, tablet, and mobile screen sizes.

## 🖥️ Screenshots

## Application Screenshots

### Login Page
![Login Page](assets/screenshots/loginpage.png)

### Dashboard
![Dashboard](assets/screenshots/dashboard.png)

### Activity Log
![Activity Log](assets/screenshots/activitylog.png)

### Group Receipt
![Group Receipt](assets/screenshots/receipt.png)

### Room Management
![Room Management](assets/screenshots/roommanagement.png)

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Application structure |
| CSS3 | Styling and responsive layouts |
| JavaScript | Application logic and interactions |
| LocalStorage | Browser-based data persistence |
| Flexbox & CSS Grid | Responsive layout management |
| Browser Storage Events | Cross-tab synchronization |
| Print CSS | Printable receipt layout |

## 📂 Project Structure

```text
CartShare/
│
├── index.html
│
├── css/
│   ├── style.css
│   └── responsive.css
│
├── js/
│   ├── app.js
│   ├── cart.js
│   ├── rooms.js
│   ├── storage.js
│   ├── activity.js
│   └── receipt.js
│
├── assets/
│   └── screenshots/
│       ├── dashboard.png
│       ├── room.png
│       ├── shared-cart.png
│       ├── activity.png
│       └── receipt.png
│
└── README.md
```

## 🚀 Getting Started

Follow these steps to run CartShare locally.

### Prerequisites

- A modern web browser.
- Visual Studio Code (recommended).
- Live Server extension (recommended).

### Installation

1. Clone the repository:

```bash
git clone https://github.com/Vero1410/CartShare.git
```

2. Navigate to the project directory:

```bash
cd CartShare
```

3. Open the project in Visual Studio Code:

```bash
code .
```

4. Open `index.html` using the Live Server extension.

Alternatively, open `index.html` directly in your browser.

## ⚙️ How It Works

1. Open the CartShare application.
2. Create a shopping room or join an existing room using its unique code.
3. Add required products to the shared shopping cart.
4. Manage items by adding or removing products.
5. Review the activity log to track shopping actions.
6. Generate and print the group's shopping receipt.

## 🔍 Implementation Notes

CartShare currently uses browser-based LocalStorage for data persistence. Its cross-tab synchronization works between tabs using the same browser profile.

The current implementation is a frontend collaboration prototype. It does not provide server-based synchronization between different devices or browser profiles.

## 🎯 Project Objectives

- Build a practical collaborative web application.
- Apply JavaScript DOM manipulation and event handling.
- Implement browser-based data persistence.
- Develop responsive layouts using CSS.
- Understand cross-tab communication.
- Generate printable documents using browser print functionality.

## 🔮 Future Enhancements

- Backend integration for multi-device collaboration.
- User authentication and account management.
- Real-time synchronization using WebSockets.
- Individual expense contribution tracking.
- Advanced shopping analytics and reports.

## 👩‍💻 Author

**Veronika S.**

B.Tech – Computer Science and Engineering

GitHub: [Vero1410](https://github.com/Vero1410)

---

*CartShare – Making collaborative shopping simpler and smarter.*
