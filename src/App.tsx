import { useState, useEffect } from 'react';
import Home from './components/Home';
import OurStory from './components/OurStory';
import Letters from './components/Letters';
import ReasonsWhy from './components/ReasonsWhy';
import SpecialDates from './components/SpecialDates';
import FutureDreams from './components/FutureDreams';
import Navigation from './components/Navigation';
import FloatingHearts from './components/FloatingHearts';
import MusicPlayer from './components/MusicPlayer';

function App() {
  const [currentSection, setCurrentSection] = useState('home');

  useEffect(() => {
    // Smooth scroll behavior
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentSection]);

  const renderSection = () => {
    switch (currentSection) {
      case 'home':
        return <Home />;
      case 'story':
        return <OurStory />;
      case 'letters':
        return <Letters />;
      case 'reasons':
        return <ReasonsWhy />;
      case 'dates':
        return <SpecialDates />;
      case 'dreams':
        return <FutureDreams />;
      default:
        return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-50 via-purple-50 to-rose-50 overflow-hidden">
      <FloatingHearts />
      <Navigation currentSection={currentSection} setCurrentSection={setCurrentSection} />
      <MusicPlayer />
      
      <main className="relative z-10">
        {renderSection()}
      </main>

      <footer className="relative z-10 py-8 text-center text-pink-400">
        <div className="max-w-4xl mx-auto px-4">
          <p className="text-sm font-light">
            Created with appreciation for Keshenie Marie Llanos 💝
          </p>
          <p className="text-xs mt-2 opacity-75">
            A friendship that means the world
          </p>
        </div>
      </footer>
    </div>
  );
}

export default App;
