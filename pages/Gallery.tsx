import React from 'react';
import { GALLERY_DRIVE_URL } from '../constants';
import Button from '../components/Button';
import { ExternalLink, Image, Folder } from 'lucide-react';

const Gallery: React.FC = () => {
  return (
    <div className="py-12 bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 text-center">
        <h1 className="text-4xl font-bold text-slate-800 mb-4">Galeria Zdjęć</h1>
        <p className="text-slate-600 mb-12 max-w-2xl mx-auto">
          Zobacz najważniejsze momenty z życia klubu. Wszystkie nasze zdjęcia przechowujemy w chmurze, aby zapewnić najwyższą jakość i łatwy dostęp.
        </p>

        {/* Main CTA */}
        <div className="bg-white p-8 md:p-12 rounded-2xl shadow-lg max-w-3xl mx-auto border border-blue-50 mb-16">
           <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
             <Image size={40} className="text-olimpia-blue" />
           </div>
           <h2 className="text-2xl font-bold mb-4">Pełne archiwum zdjęć</h2>
           <p className="text-slate-500 mb-8">
             Przejdź do naszego folderu Google Drive, gdzie znajdziesz katalogi z meczów, turniejów i wydarzeń klubowych.
           </p>
           <Button as="a" href={GALLERY_DRIVE_URL} target="_blank" className="w-full md:w-auto text-lg px-8">
             <ExternalLink size={20} className="mr-2" />
             Otwórz galerię (Google Drive)
           </Button>
        </div>

        {/* Recent Albums Teaser (Placeholders) */}
        <h3 className="text-xl font-bold text-slate-800 mb-8 text-left max-w-4xl mx-auto">Ostatnie albumy</h3>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
           {[1, 2, 3].map((i) => (
             <a 
               key={i} 
               href={GALLERY_DRIVE_URL} 
               target="_blank"
               rel="noopener noreferrer"
               className="block bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow border border-gray-100 group"
             >
               <Folder size={32} className="text-yellow-500 mb-4" />
               <h4 className="font-bold text-slate-800 group-hover:text-olimpia-blue">Mecz: Olimpia vs Rywal {i}</h4>
               <p className="text-sm text-slate-400 mt-2">Październik 2023</p>
             </a>
           ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;