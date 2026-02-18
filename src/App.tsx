import { useState } from 'react';
import Welcome from './components/Welcome';
import Music from './components/Music';
import Flowers from './components/Flowers';
import ArrowGame from './components/ArrowGame';
import Cake from './components/Cake';
import Fireworks from './components/Fireworks';
import './App.css';

type Scene = 'WELCOME' | 'MUSIC' | 'FLOWERS' | 'GAME' | 'CAKE' | 'FIREWORKS';

import Gift from './components/Gift';

function App() {
  const [scene, setScene] = useState<string>('WELCOME');

  const handleNext = () => {
    switch (scene) {
      case 'WELCOME':
        setScene('MUSIC');
        break;
      case 'MUSIC':
        setScene('CAKE');
        break;
      case 'CAKE':
        setScene('FLOWERS');
        break;
      case 'FLOWERS':
        setScene('GAME');
        break;
      case 'GAME':
        setScene('GIFT');
        break;
      case 'GIFT':
        setScene('FIREWORKS');
        break;
      case 'FIREWORKS':
        // Loop back or stay? Let's stay for now.
        break;
    }
  };

  return (
    <div className="App">
      {scene === 'WELCOME' && <Welcome onNext={handleNext} />}
      {scene === 'MUSIC' && <Music onNext={handleNext} />}
      {scene === 'FLOWERS' && <Flowers onNext={handleNext} />}
      {scene === 'GAME' && <ArrowGame onNext={handleNext} />}
      {scene === 'CAKE' && <Cake onNext={handleNext} />}
      {scene === 'GIFT' && <Gift onNext={handleNext} />}
      {scene === 'FIREWORKS' && <Fireworks />}
    </div>
  );
}

export default App;

