import React from 'react';
import { SCHEDULE } from '../data/mockData';
import { Calendar, MapPin, Clock } from 'lucide-react';

const Schedule: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 pl-4 border-l-4 border-olimpia-blue">
          Terminarz Spotkań
        </h1>

        <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100 max-w-4xl mx-auto">
          {SCHEDULE.map((match, index) => (
            <div 
              key={match.id} 
              className={`flex flex-col md:flex-row items-center p-6 ${index !== SCHEDULE.length - 1 ? 'border-b border-gray-100' : ''} hover:bg-blue-50/50 transition-colors`}
            >
              {/* Date Column */}
              <div className="md:w-1/4 flex flex-col items-center md:items-start mb-4 md:mb-0">
                <div className="flex items-center gap-2 text-slate-800 font-bold text-lg">
                  <Calendar size={18} className="text-olimpia-blue" />
                  {match.date}
                </div>
                {match.time && (
                   <div className="flex items-center gap-2 text-slate-500 text-sm mt-1">
                    <Clock size={14} />
                    {match.time}
                   </div>
                )}
              </div>

              {/* Matchup Column */}
              <div className="md:w-2/4 flex items-center justify-center gap-4 mb-4 md:mb-0 w-full">
                <div className={`flex-1 text-right font-bold ${match.isHome ? 'text-slate-900' : 'text-slate-500'}`}>
                  {match.isHome ? 'Olimpia Sztum' : match.opponent}
                </div>
                
                <div className="px-3 py-1 bg-slate-100 rounded text-slate-800 font-bold min-w-[3rem] text-center">
                  {match.score ? match.score : 'vs'}
                </div>
                
                <div className={`flex-1 text-left font-bold ${!match.isHome ? 'text-slate-900' : 'text-slate-500'}`}>
                  {!match.isHome ? 'Olimpia Sztum' : match.opponent}
                </div>
              </div>

              {/* Location Column */}
              <div className="md:w-1/4 flex justify-center md:justify-end text-sm text-slate-500">
                 <div className="flex items-center gap-1">
                    <MapPin size={16} />
                    {match.isHome ? 'Sztum' : 'Wyjazd'}
                 </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Schedule;