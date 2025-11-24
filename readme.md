
# **📘 NoteArrange**

A simple and fast **real-time collaborative note-taking app** where multiple users can edit together, see each other online, and organize notes visually.
Built with the **MERN stack** and **Socket.IO**.

---

## **✨ Features**

* **Real-time editing** with instant updates
* **JWT authentication** (login & signup)
* **Online user tracking** (see who’s viewing the note)
* **Create, edit, and delete notes** easily
* **Auto-save with debounce** to reduce server load
* **Knowledge Graph View** to visualize note connections
* **Modern Apple-inspired UI** with clean and smooth interactions

---

## **🛠 Tech Stack**

### **Frontend**

* **React**
* **TailwindCSS**
* **DaisyUI**
* **Socket.IO Client**

### **Backend**

* **Node.js**
* **Express.js**
* **MongoDB**
* **Socket.IO**

### **Authentication**

* **JWT**
* **bcrypt**

---

## **⚙️ Setup**

### **📌 Backend**

```bash
cd backend
npm install
```

Create a **.env** file:

```
PORT=5000
MONGODB_URI=your_mongo_uri
JWT_SECRET=your_secret_here
```

Start the backend:

```bash
npm start
```

---

### **💻 Frontend**

```bash
cd client
npm install
npm start
```

---

## **📌 How It Works**

* Users **sign up & log in** securely
* Each note is **real-time editable** by multiple users
* The app shows **who’s currently online** in the note
* All changes are **auto-saved** in the background
* Knowledge Graph view lets you:

  * **Drag notes around**
  * **Visually map relationships**
  * See updates **live**

