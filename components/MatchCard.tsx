import React from 'react';
import { Match } from '../types';
import { Calendar, Clock, MapPin } from 'lucide-react';

interface MatchCardProps {
  match: Match;
  type: 'last' | 'next';
}

const MatchCard: React.FC<MatchCardProps> = ({ match, type }) => {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100 flex flex-col h-full">
      <div className={`py-2 px-4 text-xs font-bold uppercase tracking-wider text-white text-center ${type === 'next' ? 'bg-olimpia-blue' : 'bg-slate-600'}`}>
        {type === 'next' ? 'Najbliższy Mecz' : 'Ostatni Wynik'}
      </div>
      
      <div className="p-6 flex flex-col items-center justify-center flex-1">
        <div className="flex items-center justify-between w-full mb-4">
          <div className="text-center w-1/3">
            <span className="block font-bold text-slate-800 text-sm md:text-base">Olimpia</span>
            <span className="text-xs text-slate-500">Gospodarz</span>
          </div>
          
          <div className="text-center w-1/3 px-2">
            {type === 'last' ? (
              <span className="text-3xl font-black text-slate-800 bg-slate-100 px-3 py-1 rounded">{match.score}</span>
            ) : (
              <span className="text-2xl font-black text-slate-400">VS</span>
            )}
          </div>
          
          <div className="text-center w-1/3">
            <span className="block font-bold text-slate-800 text-sm md:text-base">{match.opponent}</span>
            <span className="text-xs text-slate-500">{match.isHome ? 'Gość' : 'Gospodarz'}</span>
          </div>
        </div>

        <div className="w-full h-px bg-gray-100 my-4"></div>

        <div className="space-y-2 w-full">
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <Calendar size={16} className="text-olimpia-blue" />
            <span>{match.date}</span>
          </div>
          {match.time && (
             <div className="flex items-center gap-2 text-slate-600 text-sm">
             <Clock size={16} className="text-olimpia-blue" />
             <span>{match.time}</span>
           </div>
          )}
          <div className="flex items-center gap-2 text-slate-600 text-sm">
            <MapPin size={16} className="text-olimpia-blue" />
            <span>{match.isHome ? 'Stadion w Sztumie' : 'Wyjazd'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MatchCard;