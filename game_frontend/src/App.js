import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import Board from './components/Board';
import Controls from './components/Controls';
import Fireworks from './components/Fireworks';
import { calculateWinner, getAIMove, isDraw, PLAYERS } from './utils/game';

// PUBLIC_INTERFACE
/**
 * App renders the Tic Tac Toe game UI and manages interaction logic.
 * Layout:
 * - Status/messages above the board
 * - Board centered
 * - Controls (restart, player selection) below
 */
function App() {
  /** Core game state management and UI composition. */

  // Game state
  const [squares, setSquares] = useState(Array(9).fill(null));
  const [xIsNext, setXIsNext] = useState(true);
  const [mode, setMode] = useState('ai'); // 'ai' or 'human'
  const [showFireworks, setShowFireworks] = useState(false);
  const [previousWinner, setPreviousWinner] = useState(null);

  const winnerInfo = useMemo(() => calculateWinner(squares), [squares]);
  const winner = winnerInfo ? winnerInfo.winner : null;
  const winningLine = winnerInfo ? winnerInfo.line : null;
  const draw = useMemo(() => isDraw(squares), [squares]);

  const currentPlayer = xIsNext ? PLAYERS.X : PLAYERS.O;
  const aiPlays = mode === 'ai' && currentPlayer === PLAYERS.O;

  // PUBLIC_INTERFACE
  /**
   * Handle a user clicking on a square.
   * - Ignores clicks when a winner exists, square is occupied, or when it's the AI's turn
   * @param {number} index - Index of the square clicked
   */
  const handleSquareClick = (index) => {
    if (winner || squares[index] || aiPlays) return;

    const next = squares.slice();
    next[index] = currentPlayer;
    setSquares(next);
    setXIsNext(!xIsNext);
  };

  // Trigger AI move when it's the AI's turn and game is ongoing.
  useEffect(() => {
    if (!aiPlays || winner || draw) return;

    const timer = setTimeout(() => {
      const move = getAIMove(squares, PLAYERS.O, PLAYERS.X);
      if (move !== null && squares[move] === null) {
        const next = squares.slice();
        next[move] = PLAYERS.O;
        setSquares(next);
        setXIsNext(true);
      }
    }, 400); // small delay for UX

    return () => clearTimeout(timer);
  }, [aiPlays, draw, squares, winner]);

  // Trigger fireworks when a player wins
  useEffect(() => {
    if (winner && winner !== previousWinner) {
      setPreviousWinner(winner);
      // Small delay to let the winning line highlight appear first
      const timer = setTimeout(() => {
        setShowFireworks(true);
      }, 300);
      return () => clearTimeout(timer);
    } else if (!winner && previousWinner) {
      // Reset when game is restarted
      setPreviousWinner(null);
    }
  }, [winner, previousWinner]);

  // PUBLIC_INTERFACE
  /**
   * Reset the game to initial state.
   */
  const handleRestart = () => {
    setSquares(Array(9).fill(null));
    setXIsNext(true);
    setShowFireworks(false);
    setPreviousWinner(null);
  };

  // PUBLIC_INTERFACE
  /**
   * Handle fireworks animation completion.
   */
  const handleFireworksComplete = () => {
    setShowFireworks(false);
  };

  // PUBLIC_INTERFACE
  /**
   * Handle mode change: reset game and switch between AI and Two Players.
   * @param {React.ChangeEvent<HTMLSelectElement>} e
   */
  const handleModeChange = (e) => {
    setMode(e.target.value);
    // reset for a clean start in new mode
    setSquares(Array(9).fill(null));
    setXIsNext(true);
  };

  let statusText = '';
  if (winner) {
    statusText = `Winner: ${winner}`;
  } else if (draw) {
    statusText = "It's a draw!";
  } else if (aiPlays) {
    statusText = "O to move (AI)";
  } else {
    statusText = `${currentPlayer} to move`;
  }

  return (
    <div className="app-root">
      <main className="container">
        <h1 className="title">Tic Tac Toe</h1>
        <div
          className={`status ${winner ? 'status-win' : draw ? 'status-draw' : ''}`}
          role="status"
          aria-live="polite"
        >
          {statusText}
        </div>
        <Board
          squares={squares}
          onClick={handleSquareClick}
          winningLine={winningLine}
        />
        <Controls
          mode={mode}
          onModeChange={handleModeChange}
          onRestart={handleRestart}
        />
        <footer className="footer">
          <span className="hint">
            {mode === 'ai'
              ? 'You are X. The AI plays O.'
              : 'Two players mode: X and O alternate on the same device.'}
          </span>
        </footer>
      </main>
      <Fireworks
        show={showFireworks}
        onComplete={handleFireworksComplete}
        winner={winner}
      />
    </div>
  );
}

export default App;
