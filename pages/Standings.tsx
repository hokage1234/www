import React from 'react';
import { STANDINGS_URL } from '../constants';
import Button from '../components/Button';
import { ExternalLink, AlertCircle } from 'lucide-react';

const Standings: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
          <h1 className="text-3xl font-bold text-slate-800 pl-4 border-l-4 border-olimpia-blue">
            Tabela Ligi
          </h1>
          <Button as="a" href={STANDINGS_URL} target="_blank" variant="outline" className="text-sm">
            <ExternalLink size={16} className="mr-2" />
            Otwórz na PomorskiFutbol.pl
          </Button>
        </div>

        {/* Fallback / Info Box */}
        <div className="bg-blue-50 border border-blue-100 rounded-lg p-4 mb-6 flex items-start gap-3">
          <AlertCircle className="text-blue-600 shrink-0 mt-0.5" size={20} />
          <div className="text-sm text-blue-800">
            <p>Poniżej znajduje się podgląd tabeli. Jeśli nie wyświetla się poprawnie, użyj przycisku powyżej.</p>
            {/* 
              ARCHITECTURAL NOTE: 
              If iframes are blocked by X-Frame-Options in production:
              1. Create a GitHub Action to curl the external HTML daily.
              2. Parse meaningful data to JSON.
              3. Commit JSON to repo.
              4. Fetch that JSON here instead of using iframe.
            */}
          </div>
        </div>

        {/* Iframe Container */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden h-[800px] border border-gray-200 relative">
          <iframe 
            src={STANDINGS_URL} 
            className="w-full h-full border-0"
            title="Tabela ligowa"
            sandbox="allow-same-origin allow-scripts allow-popups"
            loading="lazy"
          ></iframe>
          
          {/* Overlay to encourage clicking out if scrolling is hard on mobile */}
          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-white to-transparent h-12 pointer-events-none md:hidden"></div>
        </div>
      </div>
    </div>
  );
};

export default Standings;