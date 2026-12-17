# Mind Sync

Pastel habit and headspace tracker built with the MERN stack (MongoDB, Express, React, Node.js), GSAP, and Three.js.

## Features

- Direct workspace (no sign-up/login required)
- Full CRUD for **Habits** (create, filter/search, inline edit, daily toggle with 7-day trail, delete)
- Full CRUD for **Headspace Notes** (mood tags, create, inline edit, delete)
- Animated cursive **Mind Sync** wordmark (GSAP) and ambient pastel 3D canvas (Three.js)

## Setup

### 1. Connect MongoDB Atlas

Open `backend/.env` and replace `<db_password>` in `MONGODB_URI` with your MongoDB Atlas password:

```env
MONGODB_URI=mongodb+srv://kalibakshi8_db_user:<db_password>@cluster0.v4sgojy.mongodb.net/mindsync?retryWrites=true&w=majority
```

### 2. Run Backend (`http://localhost:5001`)

```bash
cd backend
npm install
npm run dev
```

### 3. Run Frontend (`http://localhost:5174`)

```bash
cd frontend
npm install
npm run dev
```
