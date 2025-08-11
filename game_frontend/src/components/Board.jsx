import React from 'react';
import Square from './Square';
import '../App.css';

// PUBLIC_INTERFACE
/**
 * Board component renders a 3x3 Tic Tac Toe board.
 * @param {Object} props
 * @param {Array<string|null>} props.squares - Current board values.
 * @param {(index:number)=>void} props.onClick - Click handler for squares.
 * @param {number[]|null} props.winningLine - Indices of winning squares to highlight.
 */
export default function Board({ squares, onClick, winningLine }) {
  /** Renders the interactive board with 9 squares. */
  const renderSquare = (i) => (
    <Square
      key={i}
      value={squares[i]}
      onClick={() => onClick(i)}
      highlight={Array.isArray(winningLine) ? winningLine.includes(i) : false}
    />
  );

  return (
    <div className="board" role="grid" aria-label="Tic Tac Toe board">
      <div className="board-row" role="row">
        {renderSquare(0)}
        {renderSquare(1)}
        {renderSquare(2)}
      </div>
      <div className="board-row" role="row">
        {renderSquare(3)}
        {renderSquare(4)}
        {renderSquare(5)}
      </div>
      <div className="board-row" role="row">
        {renderSquare(6)}
        {renderSquare(7)}
        {renderSquare(8)}
      </div>
    </div>
  );
}
