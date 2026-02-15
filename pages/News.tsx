import React from 'react';
import { LATEST_NEWS } from '../data/mockData';
import { Link } from 'react-router-dom';

const News: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 pl-4 border-l-4 border-olimpia-blue">
          Aktualności klubowe
        </h1>
        
        <div className="space-y-6 max-w-4xl mx-auto">
          {LATEST_NEWS.map((item) => (
            <div key={item.id} className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col md:flex-row transition hover:shadow-md">
              <div className="md:w-1/3 h-48 md:h-auto relative">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-6 md:w-2/3 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-sm text-gray-400">{item.date}</span>
                    <div className="flex gap-1">
                      {item.tags.map(tag => (
                        <span key={tag} className="text-xs bg-blue-50 text-blue-600 px-2 py-0.5 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">{item.title}</h2>
                  <p className="text-slate-600 mb-4">{item.excerpt}</p>
                </div>
                <Link to={`/aktualnosci`} className="text-olimpia-blue font-semibold hover:underline self-start">
                  Czytaj więcej &rarr;
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default News;