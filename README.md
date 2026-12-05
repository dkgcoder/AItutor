# AI Learning Companion — Binary Search

A single-page React application built with Vite, Tailwind CSS, and Lucide React that teaches **Binary Search** using a strict **"Teach, Don't Tell"** Socratic methodology.

## Features

- **Split-Screen Layout**: Concept Card (Binary Search rules + 0-indexed practice array) alongside an interactive Socratic Chat Tutor.
- **Strict Socratic Limits**: Enforces a maximum of 3 learner turns, 2 progressive hints, and 1 clarifying question.
- **Session Persistence**: Automatically saves chat history, turn count, hints used, and understanding labels to `localStorage`.
- **Smart State Reset**: "Start New Run" button clears `localStorage` and resets all counters for instant re-testing.
- **Demo-Safe AI Integration**: Calls the Gemini REST API directly via `VITE_GEMINI_API_KEY`, with a deterministic Socratic fallback mode if no API key is configured.

## Setup Instructions

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create a `.env` file in the project root and add your Gemini API key:
   ```env
   VITE_GEMINI_API_KEY=your_key_here
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Build for production:
   ```bash
   npm run build
   ```
