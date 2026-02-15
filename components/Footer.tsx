import React from 'react';
import { CLUB_NAME, CLUB_CONTACT, FACEBOOK_URL } from '../constants';
import { Facebook, MapPin, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-300 py-12">
      <div className="container mx-auto px-4 grid md:grid-cols-3 gap-8">
        {/* Brand */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img 
               src="/public/logo.png" 
               alt="Logo" 
               className="w-10 h-10 object-contain brightness-0 invert" 
               onError={(e) => (e.target as HTMLImageElement).style.display = 'none'}
            />
            <span className="text-xl font-bold text-white uppercase">{CLUB_NAME}</span>
          </div>
          <p className="text-sm opacity-80 leading-relaxed">
            Historia, pasja i wychowanie poprzez sport. 
            Jesteśmy dumą Sztumu od 1946 roku.
          </p>
        </div>

        {/* Contact Short */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Kontakt</h3>
          <ul className="space-y-3">
            <li className="flex items-start gap-2">
              <MapPin size={18} className="mt-1 text-olimpia-blue" />
              <span>{CLUB_CONTACT.address}</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail size={18} className="text-olimpia-blue" />
              <a href={`mailto:${CLUB_CONTACT.email}`} className="hover:text-white transition-colors">
                {CLUB_CONTACT.email}
              </a>
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h3 className="text-white font-bold text-lg mb-4">Social Media</h3>
          <p className="mb-4 text-sm">Bądź na bieżąco z wynikami i życiem klubu.</p>
          <a 
            href={FACEBOOK_URL} 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-[#1877F2] text-white px-4 py-2 rounded hover:bg-blue-700 transition-colors"
          >
            <Facebook size={20} />
            Olimpia na FB
          </a>
        </div>
      </div>
      
      <div className="container mx-auto px-4 mt-12 pt-6 border-t border-slate-800 text-center text-xs text-slate-500">
        &copy; {new Date().getFullYear()} {CLUB_NAME}. Wszelkie prawa zastrzeżone.
      </div>
    </footer>
  );
};

export default Footer;