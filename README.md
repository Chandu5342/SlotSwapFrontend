# Event Swap Management System Frontend

This is the **frontend application** for the **Event Swap Management System**, built with **React.js (Vite)**.
It interacts with the backend API to manage users, events, and event swap requests between users.

---

## ✨ Features

### **Authentication**

* User signup and login using JWT
* Persistent authentication via `localStorage`
* Protected routes (only accessible when logged in)

### **Event Management**

* Add, update, delete, and view your own events
* Mark events as `SWAPPABLE` or `BUSY`
* View your scheduled and available slots

### **Swap Management**

* Browse available events from other users
* Send swap requests
* View **incoming** and **outgoing** swap requests
* Accept or reject swap requests
* Real-time status updates after swap acceptance

### **Other Features**

* Dynamic dashboard showing event summaries
* Search and filter options for events
* Responsive and user-friendly UI (Bootstrap-based)

---

## 📁 Folder Structure

```
frontend/
│── public/
│── src/
│   ├── api/            # Axios API methods (auth, events, swaps)
│   ├── components/     # Shared components (Navbar, ProtectedRoute)
│   ├── context/        # React Context for global Auth management
│   ├── pages/          # App pages (Login, Register, Dashboard, Events, Swaps)
│   ├── routes/         # Routing setup
│   ├── App.jsx         # Main app component
│   └── main.jsx        # Entry point
│── .env                # API URL configuration
│── package.json
```

---

##  Tech Stack

* **React.js (Vite)** – Frontend framework
* **React Router DOM** – Client-side routing
* **Axios** – HTTP requests
* **React Context API** – Global state for auth and user data
* **Bootstrap 5** – UI styling and layout
* **JWT** – Token-based authentication

---

##  Pages / Modules

| Page / Module        | Description                                           |
| -------------------- | ----------------------------------------------------- |
| **Login / Register** | Authenticate users and store JWT                      |
| **Dashboard**        | Overview of your events and swap activity             |
| **My Events**        | View, add, edit, delete, and mark events as swappable |
| **Available Events** | Browse events available for swap                      |
| **Swap Requests**    | Manage incoming/outgoing swap requests                |
| **Profile**          | View logged-in user details                           |

---

##  Backend Connection

* Update the API base URL inside `.env` file:

```env
VITE_API_URL=https://slotswapbackend.onrender.com/api
```

* The frontend consumes the API endpoints documented in the backend README.

---

## 🧪 Test Accounts

| Email                                         | Password |
| --------------------------------------------- | -------- |
| [chandu@gmail.com](mailto:chandu@gmail.com)   | 123456   |
| [honey@gmail.com](mailto:honey@gmail.com)     | 123456   |

---

## 🚀 Run Locally

```bash
git clone https://github.com/Chandu5342/SlotSwapFrontend.git
cd frontend
npm install
npm run dev
```

* The app will run on: `http://localhost:5173`

---

      ## 🖼️ Screenshots

```
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/6cc6252d-d785-4a14-81b4-c93bb99482d1" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/002e6f63-d1d9-43f0-948f-fbc5866b3ddd" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/f17ce421-cc6b-47b7-b3f6-aff1ee6b6ccc" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/32cd0f8e-a171-4e83-ab04-a623cea65b1b" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/70af4b69-4e4c-4fa1-bbfa-8fd3c0918d12" />
<img width="1366" height="768" alt="image" src="https://github.com/user-attachments/assets/1fbe6899-338e-4293-8daa-f10c58e9fccc" />




```
---

## 🌍 Live Frontend

* [Event Swap Management System Frontend (Vercel)](https://slot-swap-frontend-eta.vercel.app/)

---


