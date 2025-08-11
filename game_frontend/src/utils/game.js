//
// Game utility functions and simple AI for Tic Tac Toe.
// This module contains the core logic for winner detection, draw checks, and AI move selection.
//

export const PLAYERS = {
  X: 'X',
  O: 'O',
};

// PUBLIC_INTERFACE
/**
 * Determine if there is a winner on the board.
 * @param {Array<string|null>} squares - Flat 9-element array representing board state.
 * @returns {{winner: 'X'|'O', line: number[]}|null} Object with winner and winning line indices, or null if none.
 */
export function calculateWinner(squares) {
  /** Determine winner and winning combination. */
  const lines = [
    [0, 1, 2], // rows
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6], // cols
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8], // diagonals
    [2, 4, 6],
  ];

  for (const [a, b, c] of lines) {
    if (squares[a] && squares[a] === squares[b] && squares[a] === squares[c]) {
      return { winner: squares[a], line: [a, b, c] };
    }
  }
  return null;
}

// PUBLIC_INTERFACE
/**
 * Check if board is filled without a winner.
 * @param {Array<string|null>} squares - Current board.
 * @returns {boolean} True if draw state.
 */
export function isDraw(squares) {
  /** Determines if the board is in a draw state. */
  return squares.every((s) => s !== null) && !calculateWinner(squares);
}

/**
 * Get all indices of empty squares on the board.
 * @param {Array<string|null>} squares
 * @returns {number[]} available positions
 */
function availableMoves(squares) {
  const moves = [];
  for (let i = 0; i < squares.length; i += 1) {
    if (!squares[i]) moves.push(i);
  }
  return moves;
}

/**
 * Try to find a winning move for the specified player.
 * @param {Array<string|null>} squares
 * @param {'X'|'O'} player
 * @returns {number|null} index to win or null
 */
function findWinningMove(squares, player) {
  const moves = availableMoves(squares);
  for (const idx of moves) {
    const next = squares.slice();
    next[idx] = player;
    const res = calculateWinner(next);
    if (res && res.winner === player) {
      return idx;
    }
  }
  return null;
}

// PUBLIC_INTERFACE
/**
 * Compute a simple AI move.
 * Strategy:
 * 1) Win if possible
 * 2) Block opponent's immediate win
 * 3) Take center
 * 4) Take a corner
 * 5) Take any available side
 *
 * @param {Array<string|null>} squares - Current board state
 * @param {'X'|'O'} ai - AI player's mark (default 'O')
 * @param {'X'|'O'} human - Human player's mark (default 'X')
 * @returns {number|null} The chosen move index or null if no moves.
 */
export function getAIMove(squares, ai = PLAYERS.O, human = PLAYERS.X) {
  /** Basic rule-based AI for casual play. */
  const moves = availableMoves(squares);
  if (moves.length === 0) return null;

  // 1) Win if possible
  const winIdx = findWinningMove(squares, ai);
  if (winIdx !== null) return winIdx;

  // 2) Block opponent's immediate win
  const blockIdx = findWinningMove(squares, human);
  if (blockIdx !== null) return blockIdx;

  // 3) Take center
  if (squares[4] === null) return 4;

  // 4) Take a corner
  const corners = [0, 2, 6, 8].filter((i) => squares[i] === null);
  if (corners.length > 0) return corners[Math.floor(Math.random() * corners.length)];

  // 5) Take any side
  const sides = [1, 3, 5, 7].filter((i) => squares[i] === null);
  if (sides.length > 0) return sides[Math.floor(Math.random() * sides.length)];

  // Fallback
  return moves[0] ?? null;
}
