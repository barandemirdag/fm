import React, { useState } from 'react';
import './App.css';
import Sidebar from './components/fm/Sidebar';
import PlayerDatabase from './components/fm/PlayerDatabase';
import PlayerEditor from './components/fm/PlayerEditor';
import TeamEditor from './components/fm/TeamEditor';
import { players as initialPlayers, teams as initialTeams } from './fmData';
import { Toaster } from './components/ui/toaster';

function App() {
  const [activeView, setActiveView] = useState('players');
  const [selectedPlayer, setSelectedPlayer] = useState(null);
  const [selectedTeam, setSelectedTeam] = useState(null);
  const [players, setPlayers] = useState(initialPlayers);
  const [teams, setTeams] = useState(initialTeams);

  const handlePlayerSelect = (player) => {
    setSelectedPlayer(player);
    setActiveView('playerEditor');
  };

  const handleTeamSelect = (team) => {
    setSelectedTeam(team);
    setActiveView('teamEditor');
  };

  const handlePlayerUpdate = (updatedPlayer) => {
    setPlayers(players.map(p => p.id === updatedPlayer.id ? updatedPlayer : p));
    setSelectedPlayer(updatedPlayer);
  };

  const handleTeamUpdate = (updatedTeam) => {
    setTeams(teams.map(t => t.id === updatedTeam.id ? updatedTeam : t));
    setSelectedTeam(updatedTeam);
  };

  const renderContent = () => {
    switch (activeView) {
      case 'players':
        return (
          <PlayerDatabase 
            players={players} 
            teams={teams}
            onPlayerSelect={handlePlayerSelect}
          />
        );
      case 'playerEditor':
        return (
          <PlayerEditor 
            player={selectedPlayer}
            teams={teams}
            onUpdate={handlePlayerUpdate}
            onBack={() => setActiveView('players')}
          />
        );
      case 'teams':
        return (
          <PlayerDatabase 
            players={players} 
            teams={teams}
            onPlayerSelect={handlePlayerSelect}
            viewMode="teams"
            onTeamSelect={handleTeamSelect}
          />
        );
      case 'teamEditor':
        return (
          <TeamEditor 
            team={selectedTeam}
            players={players.filter(p => p.teamId === selectedTeam?.id)}
            onUpdate={handleTeamUpdate}
            onBack={() => setActiveView('teams')}
          />
        );
      default:
        return <PlayerDatabase players={players} teams={teams} onPlayerSelect={handlePlayerSelect} />;
    }
  };

  return (
    <div className="App flex h-screen bg-gray-900 text-gray-100">
      <Sidebar activeView={activeView} setActiveView={setActiveView} />
      <div className="flex-1 overflow-hidden">
        {renderContent()}
      </div>
      <Toaster />
    </div>
  );
}

export default App;