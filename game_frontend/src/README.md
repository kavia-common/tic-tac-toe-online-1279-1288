# Tic Tac Toe Frontend

This React app implements a browser-based Tic Tac Toe game.

Features:
- Interactive Tic Tac Toe board
- Play against another user or a basic AI (You are X, AI is O)
- Win/draw detection and visual indication (highlight winning line)
- Restart game
- Responsive, minimalistic light theme

Theme colors:
- Primary: #1976d2
- Accent: #ff5252
- Secondary: #eeeeee

Structure:
- src/utils/game.js — core game logic and AI
- src/components/Board.jsx — board rendering
- src/components/Square.jsx — individual squares
- src/components/Controls.jsx — mode selection and restart
- src/App.js — main app shell and state management
