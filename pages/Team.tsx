import React, { useState } from 'react';
import { SENIORS, JUNIORS } from '../data/mockData';
import { Player } from '../types';

const Team: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'senior' | 'junior'>('senior');

  const players = activeTab === 'senior' ? SENIORS : JUNIORS;

  return (
    <div className="py-12 min-h-screen bg-gray-50">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 pl-4 border-l-4 border-olimpia-blue">
          Kadra
        </h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-gray-200">
          <button
            onClick={() => setActiveTab('senior')}
            className={`pb-3 text-lg font-semibold transition-colors border-b-2 ${
              activeTab === 'senior' 
                ? 'border-olimpia-blue text-olimpia-blue' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Seniorzy
          </button>
          <button
            onClick={() => setActiveTab('junior')}
            className={`pb-3 text-lg font-semibold transition-colors border-b-2 ${
              activeTab === 'junior' 
                ? 'border-olimpia-blue text-olimpia-blue' 
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            Juniorzy
          </button>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {players.map((player) => (
            <div key={player.id} className="bg-white rounded-lg shadow-sm overflow-hidden group">
              <div className="aspect-[3/4] bg-gray-200 relative overflow-hidden">
                {player.image ? (
                  <img src={player.image} alt={player.name} className="w-full h-full object-cover" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gray-100 text-gray-300">
                    {/* Placeholder Silhouette */}
                    <svg className="w-24 h-24" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
                    </svg>
                  </div>
                )}
                
                {/* Number Overlay */}
                <div className="absolute top-2 right-2 bg-olimpia-blue text-white w-8 h-8 flex items-center justify-center font-bold rounded-full shadow-md">
                  {player.number}
                </div>
              </div>
              
              <div className="p-4 text-center">
                <h3 className="font-bold text-slate-800 text-lg group-hover:text-olimpia-blue transition-colors">{player.name}</h3>
                <p className="text-sm text-slate-500 uppercase tracking-wide">{player.position}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Team;