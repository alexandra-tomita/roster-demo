import React, { useState } from 'react';
import './PlayerCard.css';

const PlayerCard = ({ player }) => {
  const [isFlipped, setIsFlipped] = useState(false);
  const [showStats, setShowStats] = useState(false);

  const handleImageClick = () => {
    setIsFlipped(!isFlipped);
  };

  const handleStatsClick = (e) => {
    e.stopPropagation();
    setShowStats(!showStats);
  };

  // Split player name for display
  const nameParts = player.name.split(' ');
  const firstName = nameParts[0];
  const lastName = nameParts.slice(1).join(' ');

  return (
    <div className="player-card">
      <div className={`card-inner ${isFlipped ? 'flipped' : ''}`}>
        {/* Front of card */}
        {/* Full-card overlay */}
        {showStats && <div className="stats-overlay" />}
        <div className={`card-front ${showStats ? 'stats-active' : ''}`}>
          {/* Status Tag */}
          {player.status === 'questionable' && (
            <div className="player-status-tag">QUESTIONABLE</div>
          )}
          
          <div className="card-main-content">
            <div className="player-image-section" onClick={handleImageClick}>
              <img 
                src={player.image} 
                alt={player.name} 
                className="player-image"
              />
            </div>
           
            <div className="stats">
              <div className="player-details-left">
                {showStats ? (
                  <>
                    <div className="detail-item">
                      <span className="detail-value">{player.height}</span>
                      <span className="detail-label">HEIGHT</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-value">{player.weight}</span>
                      <span className="detail-label">WEIGHT</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-value">{player.dob}</span>
                      <span className="detail-label">DOB</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-value">{player.priorToNba}</span>
                      <span className="detail-label">PRIOR TO NBA</span>
                    </div>
                    <div className="detail-item">
                      <span className="detail-value">{player.country}</span>
                      <span className="detail-label">COUNTRY</span>
                    </div>
                </>
              ) : null}
            </div>
            
            <div className="stats-section">
              {showStats ? (
                <div className="stats-box">
                  <div className="stat-item">
                    <span className="stat-value">{player.stats.ppg}</span>
                    <span className="stat-label">PPG</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{player.stats.apg}</span>
                    <span className="stat-label">APG</span>
                  </div>
                  <div className="stat-item">
                    <span className="stat-value">{player.stats.rpg}</span>
                    <span className="stat-label">RPG</span>
                  </div>
                </div>
              ) : null}
            </div>
          </div>
        </div>  
          <div className="player-info-section">
            <div className="player-info-row">
              <div className="player-name-display">
                <div className="first-name">{firstName}</div>
                <div className="last-name">{lastName}</div>
              </div>

              <div className="number-position-block">
                <div className="jersey-number-small">{player.number}</div>
                <div className="position-text">{player.position}</div>
              </div>
            </div>

            <button className="stats-button" onClick={handleStatsClick}>
              {showStats ? 'X STATS' : '+ STATS'}
            </button>
          </div>
        </div>


        {/* Fun Facts */}
        <div className="card-back" onClick={handleImageClick}>
          <div className="fun-facts">
            <h2>FUN FACTS</h2>
            <ul>
              {player.funFacts.map((fact, index) => (
                <li key={index}>{fact}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;
