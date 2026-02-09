import React, { useState } from 'react';
import { ArrowLeft, Save, Shield, DollarSign, TrendingUp, Users } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from '../../hooks/use-toast';

const TeamEditor = ({ team, players, onUpdate, onBack }) => {
  const [editedTeam, setEditedTeam] = useState({ ...team });

  const handleSave = () => {
    onUpdate(editedTeam);
    toast({
      title: "Team Updated!",
      description: `${editedTeam.name} has been successfully updated.`,
    });
  };

  const updateField = (field, value) => {
    setEditedTeam({ ...editedTeam, [field]: value });
  };

  return (
    <div className="h-full flex flex-col bg-gray-900">
      {/* Header */}
      <div className="bg-gray-800 border-b border-gray-700 p-6">
        <div className="flex items-center gap-4 mb-4">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-gray-300 hover:text-white hover:bg-gray-700"
          >
            <ArrowLeft size={20} className="mr-2" />
            Back to Teams
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center text-white font-bold text-2xl">
              {editedTeam.name.substring(0, 2).toUpperCase()}
            </div>
            <div>
              <h2 className="text-2xl font-bold text-white mb-1">{editedTeam.name}</h2>
              <p className="text-gray-400">{editedTeam.league} • {editedTeam.country}</p>
            </div>
          </div>
          <Button
            onClick={handleSave}
            className="bg-green-600 hover:bg-green-700 text-white"
          >
            <Save size={20} className="mr-2" />
            Save Changes
          </Button>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-4xl">
          {/* Team Info */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Shield size={20} />
              Team Information
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <Label className="text-gray-300">Team Name</Label>
                <Input
                  value={editedTeam.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-gray-300">Country</Label>
                <Input
                  value={editedTeam.country}
                  onChange={(e) => updateField('country', e.target.value)}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-gray-300">League</Label>
                <Input
                  value={editedTeam.league}
                  onChange={(e) => updateField('league', e.target.value)}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
              </div>
              <div>
                <Label className="text-gray-300">Reputation (1-10000)</Label>
                <Input
                  type="number"
                  value={editedTeam.reputation}
                  onChange={(e) => updateField('reputation', parseInt(e.target.value))}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
              </div>
            </div>
          </div>

          {/* Finances */}
          <div className="bg-gray-800 rounded-lg p-6 mb-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <DollarSign size={20} />
              Finances
            </h3>
            <div className="grid grid-cols-1 gap-6">
              <div>
                <Label className="text-gray-300">Club Balance (£)</Label>
                <Input
                  type="number"
                  value={editedTeam.balance}
                  onChange={(e) => updateField('balance', parseInt(e.target.value))}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
                <p className="text-sm text-gray-400 mt-1">
                  Current: £{(editedTeam.balance / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <Label className="text-gray-300">Transfer Budget (£)</Label>
                <Input
                  type="number"
                  value={editedTeam.transferBudget}
                  onChange={(e) => updateField('transferBudget', parseInt(e.target.value))}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
                <p className="text-sm text-gray-400 mt-1">
                  Current: £{(editedTeam.transferBudget / 1000000).toFixed(1)}M
                </p>
              </div>
              <div>
                <Label className="text-gray-300">Weekly Wage Budget (£)</Label>
                <Input
                  type="number"
                  value={editedTeam.wageBudget}
                  onChange={(e) => updateField('wageBudget', parseInt(e.target.value))}
                  className="mt-2 bg-gray-700 border-gray-600 text-white"
                />
                <p className="text-sm text-gray-400 mt-1">
                  Current: £{(editedTeam.wageBudget / 1000).toFixed(0)}k per week
                </p>
              </div>
            </div>
            <div className="mt-4 p-4 bg-green-900/20 border border-green-700 rounded-lg">
              <p className="text-sm text-green-400">
                ✓ Unlimited editing - Adjust finances freely without any restrictions!
              </p>
            </div>
          </div>

          {/* Squad */}
          <div className="bg-gray-800 rounded-lg p-6">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <Users size={20} />
              Squad ({players.length} players)
            </h3>
            <div className="space-y-2">
              {players.map(player => (
                <div
                  key={player.id}
                  className="flex items-center justify-between p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-xs font-bold">
                      {player.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-medium text-white">{player.name}</p>
                      <p className="text-sm text-gray-400">
                        {player.position} • {player.age} years • CA: {player.currentAbility}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-green-400 font-medium">£{(player.value / 1000000).toFixed(0)}M</p>
                    <p className="text-sm text-gray-400">£{(player.wage / 1000).toFixed(0)}k/w</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TeamEditor;