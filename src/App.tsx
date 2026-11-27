import { BrowserRouter, Routes, Route } from 'react-router-dom';
import PrototypePage from './pages/PrototypePage';
import { VedaChatWidget } from './components/VedaChatWidget';

function App() {
  return (
    <BrowserRouter>
      {/* Global Matte Paper-Grain Noise Overlay */}
      <div
        className="pointer-events-none fixed inset-0 z-[950] opacity-[0.045] mix-blend-multiply select-none"
        aria-hidden="true"
      >
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <filter id="matte-grain">
            <feTurbulence
              type="fractalNoise"
              baseFrequency="0.75"
              numOctaves="3"
              stitchTiles="stitch"
            />
            <feColorMatrix type="saturate" values="0" />
          </filter>
          <rect width="100%" height="100%" filter="url(#matte-grain)" />
        </svg>
      </div>

      <Routes>
        <Route path="/" element={<PrototypePage />} />
      </Routes>
      <VedaChatWidget />
    </BrowserRouter>
  );
}

export default App;
