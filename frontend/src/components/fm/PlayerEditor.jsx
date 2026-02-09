import React, { useState } from 'react';
import { ArrowLeft, Save, User, TrendingUp, Zap } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { toast } from '../../hooks/use-toast';

const PlayerEditor = ({ player, teams, onUpdate, onBack }) => {
  const [editedPlayer, setEditedPlayer] = useState({ ...player });
  const [activeTab, setActiveTab] = useState('info');

  const handleSave = () => {
    onUpdate(editedPlayer);
    toast({
      title: "Player Updated!",
      description: `${editedPlayer.name} has been successfully updated.`,
    });
  };

  const updateField = (field, value) => {
    setEditedPlayer({ ...editedPlayer, [field]: value });
  };

  const updateAttribute = (attr, value) => {
    const numValue = Math.max(1, Math.min(20, parseInt(value) || 1));
    setEditedPlayer({ ...editedPlayer, [attr]: numValue });
  };

  const AttributeInput = ({ label, field }) => (
    <div className="flex items-center justify-between">
      <Label className="text-sm text-gray-300">{label}</Label>
      <Input
        type="number"
        min="1"
        max="20"
        value={editedPlayer[field]}
        onChange={(e) => updateAttribute(field, e.target.value)}
        className="w-16 bg-gray-700 border-gray-600 text-white text-center"
      />
    </div>
  );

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
            Back to Players
          </Button>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-2xl font-bold text-white mb-1">{editedPlayer.name}</h2>
            <p className="text-gray-400">
              {editedPlayer.age} years old • {editedPlayer.nationality} • {editedPlayer.position}
            </p>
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

      {/* Tabs */}
      <div className="bg-gray-800 border-b border-gray-700 px-6">
        <div className="flex gap-6">
          {['info', 'technical', 'mental', 'physical'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`py-3 px-4 font-medium transition-colors border-b-2 ${
                activeTab === tab
                  ? 'text-blue-400 border-blue-400'
                  : 'text-gray-400 border-transparent hover:text-white'
              }`}
            >
              {tab.charAt(0).toUpperCase() + tab.slice(1)}
            </button>
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto p-6">
        {activeTab === 'info' && (
          <div className="max-w-4xl">
            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <User size={20} />
                Personal Information
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-gray-300">Full Name</Label>
                  <Input
                    value={editedPlayer.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Age</Label>
                  <Input
                    type="number"
                    value={editedPlayer.age}
                    onChange={(e) => updateField('age', parseInt(e.target.value))}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Nationality</Label>
                  <Input
                    value={editedPlayer.nationality}
                    onChange={(e) => updateField('nationality', e.target.value)}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Position</Label>
                  <select
                    value={editedPlayer.position}
                    onChange={(e) => updateField('position', e.target.value)}
                    className="mt-2 w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
                  >
                    <option value="GK">GK - Goalkeeper</option>
                    <option value="DC">DC - Defender Center</option>
                    <option value="DL">DL - Defender Left</option>
                    <option value="DR">DR - Defender Right</option>
                    <option value="DM">DM - Defensive Midfielder</option>
                    <option value="CM">CM - Central Midfielder</option>
                    <option value="AM">AM - Attacking Midfielder</option>
                    <option value="LW">LW - Left Winger</option>
                    <option value="RW">RW - Right Winger</option>
                    <option value="ST">ST - Striker</option>
                  </select>
                </div>
                <div>
                  <Label className="text-gray-300">Club</Label>
                  <select
                    value={editedPlayer.teamId}
                    onChange={(e) => updateField('teamId', parseInt(e.target.value))}
                    className="mt-2 w-full bg-gray-700 border border-gray-600 text-white rounded-lg px-3 py-2"
                  >
                    {teams.map(team => (
                      <option key={team.id} value={team.id}>{team.name}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6 mb-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <TrendingUp size={20} />
                Contract & Value
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-gray-300">Market Value (£)</Label>
                  <Input
                    type="number"
                    value={editedPlayer.value}
                    onChange={(e) => updateField('value', parseInt(e.target.value))}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Weekly Wage (£)</Label>
                  <Input
                    type="number"
                    value={editedPlayer.wage}
                    onChange={(e) => updateField('wage', parseInt(e.target.value))}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </div>
            </div>

            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Zap size={20} />
                Ability
              </h3>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <Label className="text-gray-300">Current Ability (1-200)</Label>
                  <Input
                    type="number"
                    min="1"
                    max="200"
                    value={editedPlayer.currentAbility}
                    onChange={(e) => updateField('currentAbility', Math.min(200, parseInt(e.target.value) || 1))}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
                <div>
                  <Label className="text-gray-300">Potential Ability (1-200)</Label>
                  <Input
                    type="number"
                    min="1"
                    max="200"
                    value={editedPlayer.potentialAbility}
                    onChange={(e) => updateField('potentialAbility', Math.min(200, parseInt(e.target.value) || 1))}
                    className="mt-2 bg-gray-700 border-gray-600 text-white"
                  />
                </div>
              </div>
              <div className="mt-4 p-4 bg-green-900/20 border border-green-700 rounded-lg">
                <p className="text-sm text-green-400">
                  ✓ Full editing access - No restrictions! Edit any attribute freely.
                </p>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'technical' && (
          <div className="max-w-4xl">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-6">Technical Attributes (1-20)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <AttributeInput label="Corners" field="corners" />
                <AttributeInput label="Crossing" field="crossing" />
                <AttributeInput label="Dribbling" field="dribbling" />
                <AttributeInput label="Finishing" field="finishing" />
                <AttributeInput label="First Touch" field="firstTouch" />
                <AttributeInput label="Free Kicks" field="freeKicks" />
                <AttributeInput label="Heading" field="heading" />
                <AttributeInput label="Long Shots" field="longShots" />
                <AttributeInput label="Long Throws" field="longThrows" />
                <AttributeInput label="Marking" field="marking" />
                <AttributeInput label="Passing" field="passing" />
                <AttributeInput label="Penalty Taking" field="penaltyTaking" />
                <AttributeInput label="Tackling" field="tackling" />
                <AttributeInput label="Technique" field="technique" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'mental' && (
          <div className="max-w-4xl">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-6">Mental Attributes (1-20)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <AttributeInput label="Aggression" field="aggression" />
                <AttributeInput label="Anticipation" field="anticipation" />
                <AttributeInput label="Bravery" field="bravery" />
                <AttributeInput label="Composure" field="composure" />
                <AttributeInput label="Concentration" field="concentration" />
                <AttributeInput label="Decisions" field="decisions" />
                <AttributeInput label="Determination" field="determination" />
                <AttributeInput label="Flair" field="flair" />
                <AttributeInput label="Leadership" field="leadership" />
                <AttributeInput label="Off the Ball" field="offTheBall" />
                <AttributeInput label="Positioning" field="positioning" />
                <AttributeInput label="Teamwork" field="teamwork" />
                <AttributeInput label="Vision" field="vision" />
                <AttributeInput label="Work Rate" field="workRate" />
              </div>
            </div>
          </div>
        )}

        {activeTab === 'physical' && (
          <div className="max-w-4xl">
            <div className="bg-gray-800 rounded-lg p-6">
              <h3 className="text-xl font-bold text-white mb-6">Physical Attributes (1-20)</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-6">
                <AttributeInput label="Acceleration" field="acceleration" />
                <AttributeInput label="Agility" field="agility" />
                <AttributeInput label="Balance" field="balance" />
                <AttributeInput label="Jumping Reach" field="jumpingReach" />
                <AttributeInput label="Natural Fitness" field="naturalFitness" />
                <AttributeInput label="Pace" field="pace" />
                <AttributeInput label="Stamina" field="stamina" />
                <AttributeInput label="Strength" field="strength" />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PlayerEditor;