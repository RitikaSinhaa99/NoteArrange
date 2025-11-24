NoteArrange

A simple and fast real-time note-taking app where multiple users can edit together, see each other online, and organize notes visually. Built with the MERN stack and Socket.IO.

Features

Real-time editing with live updates

JWT authentication (login & signup)

Online user tracking

Create, edit, and delete notes

Auto-save with debounce

Knowledge Graph view to visualize note connections

Clean, modern UI inspired by Apple’s design style

Tech Stack

Frontend: React, TailwindCSS, DaisyUI, Socket.IO Client
Backend: Node.js, Express, Socket.IO, MongoDB
Auth: JWT + bcrypt

Setup
Backend
cd backend
npm install


Create .env:

PORT=5000
MONGODB_URI=your_mongo_uri
JWT_SECRET=your_secret_here


Run server:

npm start

Frontend
cd client
npm install
npm start

How It Works

Users log in and create notes

Changes appear instantly for everyone in the same note

Each note shows who’s viewing it

The graph view displays notes as draggable nodes