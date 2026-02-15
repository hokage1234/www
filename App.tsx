import React from 'react';
import { HashRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import News from './pages/News';
import Team from './pages/Team';
import Standings from './pages/Standings';
import Schedule from './pages/Schedule';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';

// ScrollToTop component to handle scroll position on route change in HashRouter
const ScrollToTop = () => {
  const { pathname } = useLocation();

  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const App: React.FC = () => {
  return (
    <Router>
      {/* 
         Using HashRouter because typical hosting for this type of static site (GitHub Pages, etc.) 
         often requires configuration for BrowserRouter to work with client-side routing.
      */}
      <div className="flex flex-col min-h-screen">
        <ScrollToTop />
        <Navbar />
        <main className="flex-grow pt-[72px] lg:pt-[80px]"> 
          {/* pt accounts for fixed header height */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/aktualnosci" element={<News />} />
            <Route path="/druzyna" element={<Team />} />
            <Route path="/tabela" element={<Standings />} />
            <Route path="/terminarz" element={<Schedule />} />
            <Route path="/galeria" element={<Gallery />} />
            <Route path="/kontakt" element={<Contact />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
};

export default App;