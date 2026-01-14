# Quiz Application (India GK)

A modern **India-focused General Knowledge quiz web app** built with **React + TypeScript + Vite**.

The app loads a large question bank from `public/questions.json` and serves a **new set of 50 questions per round**. It also avoids repeating questions across rounds (until the pool is exhausted) using a lightweight `localStorage` history.

## Features

- **50 questions per round**
- **Fresh questions on every restart** (tracks used question IDs)
- **Reset Question History** button (clears used history)
- **Async question bank loading** from `public/questions.json` with fallback
- **Metadata support** (category, difficulty, state, hint, source)
- **Modern UI** (glass cards, chips, progress bar, responsive layout)

## Tech Stack

- React
- TypeScript
- Vite
- ESLint

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run the app

```bash
npm run dev
```

Then open:

```text
http://localhost:5173/
```

### Build for production

```bash
npm run build
```

### Preview production build

```bash
npm run preview
```

## Question Bank

The app loads questions from:

```text
public/questions.json
```

### Question format

Each question uses this schema:

```json
{
  "id": 1,
  "question": "What is the capital of India?",
  "options": ["Mumbai", "New Delhi", "Kolkata", "Chennai"],
  "correctAnswer": 1,
  "category": "Geography",
  "difficulty": "easy",
  "state": "Delhi",
  "hint": "It is also the seat of the Government of India.",
  "source": "NCERT"
}
```

Notes:

- `correctAnswer` is the **0-based index** of the correct option.
- Optional fields: `category`, `difficulty`, `state`, `hint`, `source`.

## How “Different Questions Each Time” Works

- The app stores used question IDs in `localStorage` under:
  - `quiz_used_question_ids_v1`
- On each Start/Restart, it samples from **unused** questions first.
- If there aren’t enough unused questions left to fill a round, the history auto-resets.

You can manually clear it using the **Reset Question History** button on the Start/Results screen.

## Configuration

To change the number of questions per round, edit:

```text
src/App.tsx → QUESTIONS_PER_ROUND
```

## Deploy

This is a standard Vite app and can be deployed easily to:

- Vercel
- Netlify
- GitHub Pages (with a Vite static deploy setup)

Build output is generated in:

```text
dist/
```
