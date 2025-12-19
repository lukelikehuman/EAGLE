
import React from 'react';
import Hero from './components/Hero';
import Story from './components/Story';
import Menu from './components/Menu';
import Gallery from './components/Gallery';
import Location from './components/Location';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';

const App: React.FC = () => {
  return (
    <div className="relative w-full overflow-hidden bg-hiking-cream">
      <Hero />
      <Story />
      <Menu />
      <Gallery />
      <Location />
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default App;
