# BuildGram — Assignment 2

Instagram-style feed built with **React + TypeScript + React Router**.

## Tech Stack
- React 18
- TypeScript (strict mode, zero `any`)
- React Router v6
- Vite
- Plain CSS (no external UI libraries)

## Getting Started

```bash
npm install
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173).

## Project Structure

```
src/
├── components/
│   ├── Navbar.tsx        ← Logo + nav icons + avatar → profile link
│   ├── Feed.tsx          ← Scrollable centre column, maps mockPosts
│   ├── Post.tsx          ← Card wrapper, passes ref for comment focus
│   ├── PostHeader.tsx    ← Avatar + username → profile link + timestamp
│   ├── PostImage.tsx     ← Lazy-loaded post image
│   ├── PostActions.tsx   ← Like (toggle + count), Comment, Share, Save
│   └── PostComments.tsx  ← Caption, comment list, controlled input
│   └── ProfilePage.tsx   ← Avatar, bio, stats grid, back link
├── mockData.ts           ← 5 posts, 4 users, pre-loaded comments
├── types.ts              ← User, Comment, PostType interfaces
├── App.tsx               ← Route config: / and /profile/:username
└── main.tsx              ← BrowserRouter wrapping App
```

## Features

### Phase 1 — Component Architecture
- Full component tree matching the spec
- Client-side routing via `react-router-dom`
- Username links in `PostHeader` and `Navbar` avatar navigate to `/profile/:username`
- `ProfilePage` reads `useParams` and filters mock posts by username

### Phase 2 — TypeScript & Data Layer
- `types.ts` defines `User`, `Comment`, `PostType` with interface composition
- Optional fields (`bio?`, `postCount?`) used on profile only
- `mockData.ts` has 5 posts across 4 users, 2+ posts with pre-existing comments
- Zero `any` types; full strict-mode TypeScript
- Dynamic rendering via `.map()` with stable `key={post.id}`

### Phase 3 — Interactivity
- **Like toggle**: `isLiked` + `likeCount` state; count increments/decrements correctly
- **Save toggle**: `isSaved` boolean; bookmark icon fills on save
- **Comment input**: controlled input (`value` + `onChange`), submits on button click or Enter
- **Immutable array update**: `setComments(prev => [...prev, newComment])`
- New comment objects include `id`, `user` (currentUser), `text`, `timestamp: 'Just now'`
- Clicking the comment icon focuses the comment input (via `useRef`)
