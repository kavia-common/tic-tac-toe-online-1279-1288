import React from 'react';
import '../App.css';

// PUBLIC_INTERFACE
/**
 * Controls component renders the mode selector and restart button.
 * @param {Object} props
 * @param {'ai'|'human'} props.mode - Current play mode.
 * @param {(event: React.ChangeEvent<HTMLSelectElement>) => void} props.onModeChange - Mode change handler.
 * @param {() => void} props.onRestart - Restart game handler.
 */
export default function Controls({ mode, onModeChange, onRestart }) {
  /** Renders control panel for game interactions. */
  return (
    <div className="controls" aria-label="Game controls">
      <div className="control-group">
        <label htmlFor="mode-select" className="label">Play Mode</label>
        <select
          id="mode-select"
          className="select"
          value={mode}
          onChange={onModeChange}
          aria-label="Select play mode"
        >
          <option value="ai">Vs AI</option>
          <option value="human">Two Players</option>
        </select>
      </div>
      <button type="button" className="btn restart" onClick={onRestart} aria-label="Restart game">
        Restart
      </button>
    </div>
  );
}
