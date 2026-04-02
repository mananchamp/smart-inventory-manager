# Stockr — Inventory Manager

A clean, fast inventory tracker built with **Next.js 14 · TypeScript · Prisma · SQLite**.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Migrations
```bash
$env:DATABASE_URL="file:./dev.db"; npx prisma migrate deploy
```

### 3. Seed the Database
```bash
$env:DATABASE_URL="file:./dev.db"; npx ts-node --compiler-options '{"module":"CommonJS"}' prisma/seed.ts
```

### 4. Start the Dev Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features
- ✅ Add products (Name, SKU, Quantity)
- ✅ Search by name or SKU in real-time
- ✅ Inline quantity editing
- ✅ Delete with confirmation
- ✅ Data persists in local SQLite file (`prisma/dev.db`)
- ✅ Dark mode glassmorphism UI

## Tech Stack
| Layer | Tool |
|---|---|
| Framework | Next.js 14 (App Router) |
| Language | TypeScript |
| ORM | Prisma 7 |
| Database | SQLite |
| Styling | Vanilla CSS |
