import React, { useState } from 'react';
import { Search, Filter, ChevronDown } from 'lucide-react';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';

const PlayerDatabase = ({ players, teams, onPlayerSelect, viewMode = 'players', onTeamSelect }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [positionFilter, setPositionFilter] = useState('all');
  const [sortBy, setSortBy] = useState('name');

  const getTeamName = (teamId) => {
    const team = teams.find(t => t.id === teamId);
    return team ? team.name : 'Free Agent';
  };

  const filteredPlayers = players.filter(player => {
    const matchesSearch = player.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         getTeamName(player.teamId).toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPosition = positionFilter === 'all' || player.position === positionFilter;
    return matchesSearch && matchesPosition;
  });

  const sortedPlayers = [...filteredPlayers].sort((a, b) => {
    switch (sortBy) {
      case 'name':
        return a.name.localeCompare(b.name);
      case 'age':
        return a.age - b.age;
      case 'value':
        return b.value - a.value;
      case 'ability':
        return b.currentAbility - a.currentAbility;
      default:
        return 0;
    }
  });

  if (viewMode === 'teams') {
    return (
      <div className="h-full flex flex-col bg-gray-900">
        <div className="bg-gray-800 border-b border-gray-700 p-6">
          <h2 className="text-2xl font-bold text-white mb-4">Teams Database</h2>
          <div className="flex gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <Input
                type="text"
                placeholder="Search teams..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
              />
            </div>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {teams.filter(team => team.name.toLowerCase().includes(searchQuery.toLowerCase())).map(team => (
              <div
                key={team.id}
                onClick={() => onTeamSelect(team)}
                className="bg-gray-800 border border-gray-700 rounded-lg p-4 hover:border-blue-500 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-lg">
                    {team.name.substring(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h3 className="font-bold text-white">{team.name}</h3>
                    <p className="text-sm text-gray-400">{team.league}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm">
                  <div>
                    <span className="text-gray-400">Reputation:</span>
                    <span className="text-white ml-2">{team.reputation}</span>
                  </div>
                  <div>
                    <span className="text-gray-400">Balance:</span>
                    <span className="text-green-400 ml-2">£{(team.balance / 1000000).toFixed(0)}M</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-gray-900">
      <div className="bg-gray-800 border-b border-gray-700 p-6">
        <h2 className="text-2xl font-bold text-white mb-4">Players Database</h2>
        <div className="flex gap-4 mb-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <Input
              type="text"
              placeholder="Search players or teams..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-gray-700 border-gray-600 text-white placeholder-gray-400"
            />
          </div>
          <select
            value={positionFilter}
            onChange={(e) => setPositionFilter(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2"
          >
            <option value="all">All Positions</option>
            <option value="GK">GK</option>
            <option value="DC">DC</option>
            <option value="DM">DM</option>
            <option value="CM">CM</option>
            <option value="AM">AM</option>
            <option value="LW">LW</option>
            <option value="RW">RW</option>
            <option value="ST">ST</option>
          </select>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="bg-gray-700 border border-gray-600 text-white rounded-lg px-4 py-2"
          >
            <option value="name">Name</option>
            <option value="age">Age</option>
            <option value="value">Value</option>
            <option value="ability">Ability</option>
          </select>
        </div>
        <div className="text-sm text-gray-400">
          Showing {sortedPlayers.length} of {players.length} players
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <table className="w-full">
          <thead className="bg-gray-800 sticky top-0">
            <tr className="text-left text-sm text-gray-400 border-b border-gray-700">
              <th className="p-4 font-medium">Player</th>
              <th className="p-4 font-medium">Age</th>
              <th className="p-4 font-medium">Nat</th>
              <th className="p-4 font-medium">Pos</th>
              <th className="p-4 font-medium">Club</th>
              <th className="p-4 font-medium">CA/PA</th>
              <th className="p-4 font-medium">Value</th>
              <th className="p-4 font-medium">Wage</th>
            </tr>
          </thead>
          <tbody>
            {sortedPlayers.map(player => (
              <tr
                key={player.id}
                onClick={() => onPlayerSelect(player)}
                className="border-b border-gray-800 hover:bg-gray-800 cursor-pointer transition-colors"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {player.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <span className="font-medium text-white">{player.name}</span>
                  </div>
                </td>
                <td className="p-4 text-gray-300">{player.age}</td>
                <td className="p-4 text-gray-300">{player.nationality}</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-blue-600 rounded text-xs font-medium">
                    {player.position}
                  </span>
                </td>
                <td className="p-4 text-gray-300">{getTeamName(player.teamId)}</td>
                <td className="p-4">
                  <span className="text-green-400 font-medium">{player.currentAbility}</span>
                  <span className="text-gray-500 mx-1">/</span>
                  <span className="text-yellow-400">{player.potentialAbility}</span>
                </td>
                <td className="p-4 text-green-400">£{(player.value / 1000000).toFixed(0)}M</td>
                <td className="p-4 text-gray-300">£{(player.wage / 1000).toFixed(0)}k</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default PlayerDatabase;