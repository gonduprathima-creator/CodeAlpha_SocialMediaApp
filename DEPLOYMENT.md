# Deployment Guide

This app deploys as two separate pieces, both on free tiers:

- **Database** → MongoDB Atlas (free cluster)
- **Backend API** → Render (free web service)
- **Frontend** → Vercel (same platform you already use for SkillSwap)

Total time: ~20 minutes.

---

## Step 1 — Create a free MongoDB database

1. Go to https://www.mongodb.com/cloud/atlas/register and sign up (or log in).
2. Create a **free M0 cluster** (any provider/region is fine).
3. Under **Database Access**, add a database user with a username and password (save these).
4. Under **Network Access**, click **Add IP Address** → **Allow Access from Anywhere** (`0.0.0.0/0`) — needed since Render's IP isn't static.
5. Click **Connect** on your cluster → **Drivers** → copy the connection string. It looks like:
   ```
   mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
6. Replace `<username>` and `<password>` with your real values, and add a database name before the `?`, e.g. `.../thread?retryWrites...`. Save this full string — it's your `MONGO_URI`.

---

## Step 2 — Push the code to GitHub

1. Create a new GitHub repo named exactly **`CodeAlpha_SocialMediaApp`** (per the internship instructions).
2. From the project root:
   ```bash
   git init
   git add .
   git commit -m "Initial commit: Interest social media app"
   git branch -M main
   git remote add origin https://github.com/gonduprathima-creator/CodeAlpha_SocialMediaApp.git
   git push -u origin main
   ```

---

## Step 3 — Deploy the backend on Render

1. Go to https://render.com and sign in with GitHub.
2. Click **New +** → **Web Service** → select your `CodeAlpha_SocialMediaApp` repo.
3. Configure:
   - **Root Directory:** `backend`
   - **Runtime:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
   - **Instance type:** Free
4. Under **Environment Variables**, add:
   | Key | Value |
   |---|---|
   | `MONGO_URI` | the connection string from Step 1 |
   | `JWT_SECRET` | any long random string (e.g. generate one at https://randomkeygen.com) |
   | `PORT` | `5000` |
5. Click **Create Web Service**. Wait for the build to finish, then copy your live URL, e.g.:
   ```
   https://codealpha-socialmediaapp.onrender.com
   ```
6. Test it by visiting that URL — you should see `{"message":"CodeAlpha Social Media API is running"}`.

> Free Render services spin down after inactivity, so the first request after idle time can take ~30–50 seconds to wake up. That's normal.

---

## Step 4 — Deploy the frontend on Vercel

1. Go to https://vercel.com and sign in with GitHub (you've done this before for SkillSwap).
2. Click **Add New** → **Project** → import `CodeAlpha_SocialMediaApp`.
3. Configure:
   - **Root Directory:** `frontend`
   - **Framework Preset:** Vite (auto-detected)
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
4. Under **Environment Variables**, add:
   | Key | Value |
   |---|---|
   | `VITE_API_URL` | `https://codealpha-socialmediaapp.onrender.com/api` (your Render URL + `/api`) |
5. Click **Deploy**. Once it finishes, Vercel gives you a live URL like:
   ```
   https://codealpha-socialmediaapp.vercel.app
   ```

---

## Step 5 — Verify everything works

1. Open your Vercel URL.
2. Register a new account, create a post, like it, comment, and follow another test account.
3. If something fails, open the browser console (F12) — most issues are:
   - `VITE_API_URL` missing the `/api` suffix
   - CORS errors — confirm the backend is running (Render dashboard → Logs)
   - MongoDB not connecting — double-check the connection string and that `0.0.0.0/0` is allowed in Atlas Network Access

---

## Step 6 — Finish the CodeAlpha submission

1. Update the README's "Live demo" line with your Vercel URL.
2. Commit and push that small change.
3. Record a short video walking through the app (register → post → like → comment → follow → profile).
4. Post it on LinkedIn tagging **@CodeAlpha**, with the GitHub repo link.
5. Submit the task via the CodeAlpha submission form.
