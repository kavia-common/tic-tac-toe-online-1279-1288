import React from 'react';
import '../App.css';

// PUBLIC_INTERFACE
/**
 * Square component represents a single cell on the board.
 * @param {Object} props
 * @param {'X'|'O'|null} props.value - Current value in the square.
 * @param {() => void} props.onClick - Click handler.
 * @param {boolean} props.highlight - Whether to highlight the square (part of the winning line).
 */
export default function Square({ value, onClick, highlight }) {
  /** Button styled to be responsive and accessible. */
  return (
    <button
      type="button"
      className={`square ${highlight ? 'square-highlight' : ''}`}
      onClick={onClick}
      aria-label={value ? `Square with ${value}` : 'Empty square'}
    >
      {value}
    </button>
  );
}
