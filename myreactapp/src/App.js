import React from 'react';
import './App.css';
import PlayerCard from './components/PlayerCard';
import { players } from './data/players';

function App() {
  return (
    <div className="App">
      <div className="app-container">
        <h1 className="app-title">ROSTER</h1>
        <div className="players-grid">
          {players.map(player => (
            <PlayerCard key={player.id} player={player} />
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
