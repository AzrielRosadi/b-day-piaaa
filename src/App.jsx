// src/App.jsx

import { useState, useRef } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import HeroGallery from "./components/HeroGallery";

import surpriseMusic from "./assets/backsound.mp3";

function App() {
  const [loading, setLoading] = useState(true);
  const surpriseAudioRef = useRef(null);
  // ✅ State baru untuk melacak interaksi pertama
  const [isInteracted, setIsInteracted] = useState(false);

  const handleCelebrationStart = () => {
    surpriseAudioRef.current
      ?.play()
      .catch((e) => console.error("Surprise audio play failed:", e));
  };

  const handleCelebrationEnd = () => {
    if (surpriseAudioRef.current && surpriseAudioRef.current.volume > 0) {
      let vol = surpriseAudioRef.current.volume;
      const fadeOut = setInterval(() => {
        if (vol > 0.1) {
          vol -= 0.1;
          surpriseAudioRef.current.volume = vol;
        } else {
          surpriseAudioRef.current.pause();
          surpriseAudioRef.current.currentTime = 0;
          clearInterval(fadeOut);
        }
      }, 50);
    }
  };

  // ✅ Fungsi baru untuk menangani interaksi pertama dari LoadingScreen
  const handleUserInteraction = () => {
    setIsInteracted(true); // Tandai bahwa user sudah berinteraksi
  };

  const handleLoadingComplete = () => {
    setLoading(false);
  };

  return (
    <div className="bg-gradient-to-br from-white-custom via-light-pink to-medium-pink font-body">
      <audio ref={surpriseAudioRef} src={surpriseMusic} loop preload="auto" />
      <AnimatePresence>
        {/* ✅ Kirim state dan fungsi baru ke LoadingScreen */}
        {loading && (
          <LoadingScreen
            onLoadingComplete={handleLoadingComplete}
            onUserInteraction={handleUserInteraction}
            isInteracted={isInteracted}
          />
        )}
      </AnimatePresence>
      {!loading && (
        <main>
          <HeroGallery
            onCelebrationStart={handleCelebrationStart}
            onCelebrationEnd={handleCelebrationEnd}
          />
        </main>
      )}
    </div>
  );
}

export default App;
