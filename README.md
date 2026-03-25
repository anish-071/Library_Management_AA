# Library Management System

A full-stack, production-ready Library Management System web application using the MERN stack (MongoDB, Express.js, React.js, Node.js). 

## 🌟 Key Features

### 🔐 Authentication System
- Secure Login and Registration pages (JWT-based).
- Passwords hashed using bcrypt.
- React Router Protected Routes.

### 📚 Dashboard (Main Page)
- Real-time book search and category-based filtering.
- Display books in a responsive grid/card layout.
- "Add to Favorites / Wishlist" functionality with instant UI update.

### 🎨 UI/UX Design
- **Glassmorphism** styling (blur, transparency, dark mode).
- Google Font "Poppins".
- Micro-animations via **Framer Motion** (page transitions, hover effects).
- **Lucide React** used for crisp SVG iconography.

## 🛠 Tech Stack
- **Frontend**: React (Vite), React Router v6, Axios, Framer Motion, Lucide React, vanilla CSS.
- **Backend**: Node.js, Express.js, JWT, bcryptjs, Mongoose.
- **Database**: MongoDB.

## 🚀 Running the App Locally

### Prerequisites
- Node.js (v18+)
- Local MongoDB running on `mongodb://127.0.0.1:27017` (or modify `.env` to point to MongoDB Atlas).

### 1. Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Install packages: `npm install`
3. Optional: Seed the database with books: `npm run seed`
4. Start the server: `npm start` (or `npm run dev` for nodemon)

*Backend will run on http://localhost:5000*

### 2. Frontend Setup
1. Navigate to the `frontend` folder: `cd frontend`
2. Install packages: `npm install`
3. Start the Vite dev server: `npm run dev`

*Frontend will run on http://localhost:5173*

## 🌍 Deployment

### 1. Backend (Render / Railway)
- Push the `backend` folder to a GitHub repository.
- Connect your GitHub repo to a service like [Render.com](https://render.com) or [Railway.app](https://railway.app).
- Set Environment Variables:
  - `MONGO_URI` (your MongoDB Atlas connection string).
  - `JWT_SECRET` (generate a secure random string).
  - `PORT` (auto-assigned by the host, or default 5000).

### 2. Frontend (Vercel)
- Push the `frontend` folder to a GitHub repository.
- Connect the repo to [Vercel](https://vercel.com).
- Ensure the Build Command is `npm run build` and Output Directory is `dist`.
- Update your absolute URLs in the code (e.g., `axios.get('http://localhost:5000/api/...')`) to use an environment variable `import.meta.env.VITE_API_URL` pointing to the live backend URL.

---
**Enjoy your new dynamic Library App!** 🚀
"# Library_Management_AA" 
