import React from 'react';
import { COACHES, CLUB_CONTACT } from '../constants';
import { Phone, Mail, MapPin, User, Building2 } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-slate-800 mb-8 pl-4 border-l-4 border-olimpia-blue">
          Kontakt
        </h1>

        <div className="grid lg:grid-cols-3 gap-8">
          
          {/* Main Club Info */}
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100 lg:col-span-1 h-fit">
            <h2 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <Building2 className="text-olimpia-blue" /> Biuro Klubu
            </h2>
            <div className="space-y-4">
              <div className="flex items-start gap-3">
                <MapPin className="text-slate-400 mt-1" size={20} />
                <div>
                  <span className="block font-semibold text-slate-700">Adres</span>
                  <p className="text-slate-600">{CLUB_CONTACT.address}</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <Mail className="text-slate-400 mt-1" size={20} />
                <div>
                   <span className="block font-semibold text-slate-700">E-mail ogólny</span>
                   <a href={`mailto:${CLUB_CONTACT.email}`} className="text-olimpia-blue hover:underline">
                     {CLUB_CONTACT.email}
                   </a>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-gray-100">
                <p className="text-sm text-slate-500">
                  <span className="font-semibold">NIP:</span> {CLUB_CONTACT.nip}<br/>
                  <span className="font-semibold">REGON:</span> {CLUB_CONTACT.regon}
                </p>
              </div>
            </div>
          </div>

          {/* Coaches Grid */}
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-6">
            {COACHES.map((coach, idx) => (
              <div key={idx} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-blue-50 p-3 rounded-full">
                    <User className="text-olimpia-blue" size={24} />
                  </div>
                  <div>
                    <span className="block text-xs font-bold text-olimpia-blue uppercase tracking-wider">{coach.role}</span>
                    <h3 className="font-bold text-lg text-slate-800">{coach.name}</h3>
                  </div>
                </div>
                
                <div className="space-y-3 mt-4">
                  <a href={`tel:${coach.phone.replace(/\s/g, '')}`} className="flex items-center gap-3 text-slate-600 hover:text-olimpia-blue transition-colors bg-gray-50 p-3 rounded-lg">
                    <Phone size={18} />
                    <span className="font-medium">{coach.phone}</span>
                  </a>
                  <a href={`mailto:${coach.email}`} className="flex items-center gap-3 text-slate-600 hover:text-olimpia-blue transition-colors bg-gray-50 p-3 rounded-lg">
                    <Mail size={18} />
                    <span className="font-medium">{coach.email}</span>
                  </a>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Contact;