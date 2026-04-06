# Personal Book Vault

A colorful mini React application to manage your personal reading collection.

## Submission Details

- Name: Lidiya Mesenbet
- Task: Frontend Internship Task
- Company: Zulu Tech

## Overview

The Personal Book Vault lets users:
- Browse a predefined local catalog of books
- Add books to a personal vault
- Mark books as Read/Unread
- Remove books from the vault
- View reading stats on the Home dashboard

Vault data is persisted with Zustand `persist`, so data remains after refresh.

## Tech Stack

- React + Vite + TypeScript
- TanStack Router
- Zustand (with persist middleware)
- Tailwind CSS
- Local constant data source (`book-vault/src/data/catalog.ts`)

## Routes

- `/` - Home dashboard with reading statistics
- `/browse` - Browse/search/filter books and add to vault
- `/vault` - View saved books, toggle Read status, and remove books

## Zustand Store Contract

Store file: `book-vault/src/store/bookStore.tsx`

- `vault: Book[]`
- `addToVault(book)`
- `removeFromVault(id)`
- `toggleRead(id)`

Each `Book` includes:
- `id`
- `title`
- `author`
- `coverImage`
- `isRead`

## Getting Started

From project root:

```bash
cd book-vault
npm install
npm run dev
```

Build and lint:

```bash
cd book-vault
npm run lint
npm run build
```

## Screenshots

### Home
![Home](./book-vault/src/assets/Screenshot%201.png)

### Browse
![Browse](./book-vault/src/assets/Screenshot%202.png)

### Vault
![Vault](./book-vault/src/assets/Screenshot%203.png)
