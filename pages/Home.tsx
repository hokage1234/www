import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Facebook } from 'lucide-react';
import Button from '../components/Button';
import MatchCard from '../components/MatchCard';
import { NEXT_MATCH, RECENT_MATCH, LATEST_NEWS } from '../data/mockData';
import { FACEBOOK_URL } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative h-[80vh] min-h-[500px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/1920/1080?grayscale&blur=2" 
            alt="Stadion Tło" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-blue-900/90 to-blue-600/60 mix-blend-multiply"></div>
        </div>

        {/* Content */}
        <div className="container mx-auto px-4 relative z-10 text-center text-white">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold mb-6 tracking-tight drop-shadow-md">
            Witaj w <span className="text-blue-200">Olimpii</span>
          </h1>
          <p className="text-lg md:text-2xl mb-8 max-w-2xl mx-auto text-blue-50 font-light">
            Pasja, tradycja i walka do ostatniego gwizdka. Oficjalny serwis Klubu Piłkarskiego w Sztumie.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button as="a" href={FACEBOOK_URL} target="_blank" variant="white">
              Dołącz do nas
            </Button>
            <Button as="a" href="#terminarz" variant="outline" className="border-white text-white hover:bg-white hover:text-olimpia-blue">
              Zobacz terminarz
            </Button>
          </div>
        </div>
      </section>

      {/* Match Center - Negative Margin to overlap Hero */}
      <section className="relative z-20 -mt-20 mb-16 px-4">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            <MatchCard type="next" match={NEXT_MATCH} />
            <MatchCard type="last" match={RECENT_MATCH} />
          </div>
        </div>
      </section>

      {/* Latest News */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-800">Aktualności</h2>
              <div className="h-1 w-20 bg-olimpia-blue mt-2 rounded"></div>
            </div>
            <Link to="/aktualnosci" className="hidden sm:flex items-center gap-1 text-olimpia-blue font-semibold hover:gap-2 transition-all">
              Wszystkie wpisy <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {LATEST_NEWS.map((news) => (
              <article key={news.id} className="group cursor-pointer">
                <Link to={`/aktualnosci`}>
                  <div className="overflow-hidden rounded-xl aspect-video mb-4 relative">
                    <img 
                      src={news.image} 
                      alt={news.title} 
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-2 left-2 bg-white/90 backdrop-blur px-2 py-1 text-xs font-bold text-slate-800 rounded">
                      {news.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2 group-hover:text-olimpia-blue transition-colors">
                    {news.title}
                  </h3>
                  <p className="text-slate-600 text-sm line-clamp-3">
                    {news.excerpt}
                  </p>
                </Link>
              </article>
            ))}
          </div>
          
          <div className="mt-8 text-center sm:hidden">
            <Button as="a" href="/#/aktualnosci" variant="outline" className="w-full">
              Zobacz wszystkie
            </Button>
          </div>
        </div>
      </section>

      {/* Facebook CTA */}
      <section className="py-16 bg-slate-50 border-t border-gray-200">
        <div className="container mx-auto px-4 text-center">
          <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-sm border border-gray-100">
            <Facebook size={48} className="text-[#1877F2] mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-2 text-slate-800">Bądź na bieżąco</h2>
            <p className="text-slate-600 mb-6">
              Najświeższe relacje live, zdjęcia z meczów i życie klubu znajdziesz na naszym fanpage'u.
            </p>
            <Button as="a" href={FACEBOOK_URL} target="_blank" variant="primary" className="bg-[#1877F2] hover:bg-blue-700">
              Przejdź na Facebooka
            </Button>
            
            {/* 
              TODO: Future implementation of Facebook Page Plugin
              <div id="fb-root"></div>
              <script async defer crossorigin="anonymous" src="..."></script>
              <div class="fb-page" data-href={FACEBOOK_URL} ...></div>
            */}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;