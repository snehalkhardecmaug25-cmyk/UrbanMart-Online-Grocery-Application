# Urban Mart API (Beginner-friendly)

Simple Node.js + Express + MySQL backend with JWT auth.

## 1) Prerequisites
- Node.js 18+
- MySQL running locally

## 2) Setup database
Create database:
```sql
CREATE DATABASE IF NOT EXISTS urban_mart;
```

## 3) Configure environment
Create a `.env` file in `server/` (copy from below):
```
PORT=4000
CLIENT_URL=http://localhost:5173

DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=
DB_NAME=urban_mart

JWT_SECRET=super_secret_change_me
```

## 4) Install & run
```bash
cd server
npm install
npm run dev
```
Server runs on http://localhost:4000

## 5) API Endpoints
- Auth
  - POST /api/auth/register { name, email, password }
  - POST /api/auth/login { email, password }
- Products
  - GET /api/products?category=fruits&search=apple
  - POST /api/products (admin only)
  - PUT /api/products/:id (admin only)
  - DELETE /api/products/:id (admin only)

Use `Authorization: Bearer <token>` header for admin actions.

## 6) Notes
- Tables are auto-created on startup (users, products)
- To make yourself admin, in MySQL: `UPDATE users SET role='admin' WHERE email='you@example.com';`
- Images are just URLs (use your frontend public paths like `/apple_image.png`).


