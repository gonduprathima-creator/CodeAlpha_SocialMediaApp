# CodeAlpha_SocialMediaApp — Interest

A mini social media platform built for the CodeAlpha internship (Task 2).

**Live demo:** _add your deployed frontend URL here after deployment_
**Video walkthrough:** _add your LinkedIn video link here_

## Features

- User registration & login (JWT-based auth, hashed passwords)
- User profiles with bio, follower/following counts
- Create, view, and delete posts
- Comment on posts
- Like / unlike posts
- Follow / unfollow other users
- Fully responsive feed and profile pages

## Tech stack

| Layer    | Technology                                  |
| -------- | -------------------------------------------- |
| Frontend | React (Vite), Tailwind CSS, React Router     |
| Backend  | Node.js, Express.js                          |
| Database | MongoDB (Mongoose)                           |
| Auth     | JSON Web Tokens (JWT), bcrypt password hashing |

## Project structure

```
CodeAlpha_SocialMediaApp/
├── backend/          Express API (auth, posts, users)
├── frontend/         React + Vite + Tailwind client
├── README.md
└── DEPLOYMENT.md      Step-by-step guide to deploy both parts for free
```

## Running locally

### 1. Backend

```bash
cd backend
cp .env.example .env    # fill in MONGO_URI and JWT_SECRET
npm install
npm run dev              # starts on http://localhost:5000
```

### 2. Frontend

```bash
cd frontend
cp .env.example .env     # set VITE_API_URL=http://localhost:5000/api
npm install
npm run dev               # starts on http://localhost:5173
```

Open http://localhost:5173, register an account, and start posting.

## Deployment

See [DEPLOYMENT.md](./DEPLOYMENT.md) for the full free-tier deployment guide
(MongoDB Atlas + Render for the backend, Vercel for the frontend).

## API overview

| Method | Route                       | Auth | Description                  |
| ------ | ---------------------------- | ---- | ----------------------------- |
| POST   | /api/auth/register           | No   | Create an account              |
| POST   | /api/auth/login              | No   | Log in                        |
| GET    | /api/users/me                | Yes  | Get current user               |
| GET    | /api/users/:username         | No   | Get a profile + their posts    |
| PUT    | /api/users/me/update         | Yes  | Update name/bio                |
| POST   | /api/users/:id/follow        | Yes  | Follow / unfollow a user       |
| GET    | /api/posts                   | No   | Get the feed (all posts)       |
| POST   | /api/posts                   | Yes  | Create a post                  |
| DELETE | /api/posts/:id               | Yes  | Delete your own post           |
| POST   | /api/posts/:id/like          | Yes  | Like / unlike a post           |
| POST   | /api/posts/:id/comments      | Yes  | Comment on a post              |

## Submission checklist (per CodeAlpha instructions)

- [ ] Push this repo to GitHub as `CodeAlpha_SocialMediaApp`
- [ ] Deploy backend (Render) and frontend (Vercel) — see DEPLOYMENT.md
- [ ] Share internship status on LinkedIn, tagging @CodeAlpha
- [ ] Post a video explanation on LinkedIn with the GitHub repo link
- [ ] Submit via the CodeAlpha submission form
