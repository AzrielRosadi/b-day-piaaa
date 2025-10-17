// src/components/LoadingScreen.jsx

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const emojis = ["😛", "😜", "😝", "🥸", "🧐"];
const texts = ["piaaa...", "piuul...", "piool..."];

// ✅ Terima prop baru
const LoadingScreen = ({
  onLoadingComplete,
  onUserInteraction,
  isInteracted,
}) => {
  const [emojiIndex, setEmojiIndex] = useState(0);
  const [textIndex, setTextIndex] = useState(0);

  // Jalankan animasi HANYA SETELAH user berinteraksi
  useEffect(() => {
    if (!isInteracted) return; // Jangan jalankan jika belum ada interaksi

    const emojiInterval = setInterval(() => {
      setEmojiIndex((prevIndex) => (prevIndex + 1) % emojis.length);
    }, 800);

    const textInterval = setInterval(() => {
      setTextIndex((prevIndex) => {
        const nextIndex = (prevIndex + 1) % texts.length;
        if (nextIndex === texts.length - 1) {
          setTimeout(() => {
            onLoadingComplete();
          }, 2000);
          clearInterval(textInterval);
        }
        return nextIndex;
      });
    }, 1500);

    return () => {
      clearInterval(emojiInterval);
      clearInterval(textInterval);
    };
  }, [isInteracted, onLoadingComplete]);

  return (
    // ✅ Tambahkan onClick handler di sini
    <div
      className="fixed inset-0 bg-light-pink z-50 flex flex-col items-center justify-center gap-4 cursor-pointer"
      onClick={onUserInteraction} // Panggil fungsi saat diklik/diketuk
    >
      {/* Tampilkan prompt jika belum ada interaksi */}
      {!isInteracted && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl animate-bounce">💌</div>
          <p className="text-dark-pink font-body text-xl mt-4">
            Ketuk untuk membuka kejutan
          </p>
        </motion.div>
      )}

      {/* Tampilkan animasi loading setelah ada interaksi */}
      {isInteracted && (
        <>
          <AnimatePresence mode="wait">
            <motion.div
              key={emojiIndex}
              initial={{ opacity: 0, scale: 0.5, rotate: -90 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              exit={{ opacity: 0, scale: 0.5, rotate: 90 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="text-6xl"
            >
              {emojis[emojiIndex]}
            </motion.div>
          </AnimatePresence>
          <div className="h-8 overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={textIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="text-dark-pink font-body text-lg"
              >
                {texts[textIndex]}
              </motion.p>
            </AnimatePresence>
          </div>
        </>
      )}
    </div>
  );
};

export default LoadingScreen;
