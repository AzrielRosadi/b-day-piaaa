// src/components/HeroGallery.jsx

import { useRef, useState, useEffect } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import ConfettiEffect from "./ConfettiEffect";

// Import fotomu
import foto1 from "../assets/pia1.jpg";
import foto2 from "../assets/pia2.png";
import foto3 from "../assets/pia3.png";
import foto4 from "../assets/pia4.png";
import foto5 from "../assets/pia5.png";
import foto6 from "../assets/pia6.png";
import foto7 from "../assets/pia7.png";
import foto8 from "../assets/pia8.png";
import foto9 from "../assets/pia9.png";
import foto10 from "../assets/pia10.png";

const photosData = [
  { id: 1, url: foto1, caption: "piaaa" },
  { id: 2, url: foto2, caption: "piuul" },
  { id: 3, url: foto3, caption: "piool" },
  { id: 4, url: foto4, caption: "bapiaa" },
  { id: 5, url: foto5, caption: "bapiuul" },
  { id: 6, url: foto6, caption: "viaaa" },
  { id: 7, url: foto7, caption: "viuul" },
  { id: 8, url: foto8, caption: "bapiaa" },
  { id: 9, url: foto9, caption: "piaaa" },
  { id: 10, url: foto10, caption: "viaaa" },
];

const desktopPositions = [
  { x: "-35vw", y: "-40vh", rotate: -8 },
  { x: "35vw", y: "-35vh", rotate: 5 },
  { x: "-30vw", y: "10vh", rotate: 10 },
  { x: "40vw", y: "15vh", rotate: -4 },
  { x: "0vw", y: "-15vh", rotate: -2 },
  { x: "-25vw", y: "35vh", rotate: 6 },
  { x: "30vw", y: "40vh", rotate: -10 },
  { x: "0vw", y: "25vh", rotate: 3 },
  { x: "-5vw", y: "-40vh", rotate: 8 },
  { x: "10vw", y: "0vh", rotate: -6 },
];

const mobilePositions = [
  { x: "-25vw", y: "-40vh", rotate: -8 },
  { x: "25vw", y: "-35vh", rotate: 5 },
  { x: "-30vw", y: "0vh", rotate: 10 },
  { x: "30vw", y: "5vh", rotate: -4 },
  { x: "0vw", y: "-15vh", rotate: -2 },
  { x: "-25vw", y: "35vh", rotate: 6 },
  { x: "25vw", y: "30vh", rotate: -10 },
  { x: "0vw", y: "20vh", rotate: 3 },
  { x: "-5vw", y: "-25vh", rotate: 8 },
  { x: "10vw", y: "-5vh", rotate: -6 },
];

const initialStackTransforms = [
  { rotate: -8, x: -5, y: 2 },
  { rotate: 5, x: 3, y: -4 },
  { rotate: -3, x: 6, y: 5 },
  { rotate: 10, x: -4, y: -2 },
  { rotate: -5, x: 0, y: 3 },
  { rotate: 6, x: -7, y: 0 },
  { rotate: 2, x: 2, y: -5 },
  { rotate: -9, x: 5, y: 4 },
  { rotate: 7, x: -2, y: 1 },
  { rotate: -4, x: 0, y: -3 },
];

const textOutlineStyle = {
  filter: `
    drop-shadow(3px 3px 0 #C2185B) drop-shadow(-3px -3px 0 #C2185B) 
    drop-shadow(3px -3px 0 #C2185B) drop-shadow(-3px 3px 0 #C2185B)
    drop-shadow(0px 5px 15px rgba(0,0,0,0.5))`,
};

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return isMobile;
};

const Photo = ({ index, scrollYProgress, isMobile }) => {
  const photoPositions = isMobile ? mobilePositions : desktopPositions;
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    [`${initialStackTransforms[index].x}px`, photoPositions[index].x]
  );
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    [`${initialStackTransforms[index].y}px`, photoPositions[index].y]
  );
  const rotate = useTransform(
    scrollYProgress,
    [0, 1],
    [initialStackTransforms[index].rotate, photoPositions[index].rotate]
  );
  const scale = useTransform(
    scrollYProgress,
    [0, 1],
    [isMobile ? 0.6 : 0.8, 1]
  );

  return (
    <motion.div
      className="absolute bg-white p-2 md:p-3 rounded-lg md:rounded-xl shadow-2xl flex flex-col items-center w-[150px] md:w-[220px]"
      style={{
        x,
        y,
        rotate,
        scale,
        top: "calc(50% - 100px)",
        left: "calc(50% - 75px)",
        zIndex: index,
      }}
    >
      <img
        src={photosData[index].url}
        alt={photosData[index].caption}
        className="w-full h-36 md:h-56 object-cover rounded-md"
      />
      <p className="mt-2 font-body text-dark-pink text-center text-xs md:text-sm">
        {photosData[index].caption}
      </p>
    </motion.div>
  );
};

const HeroGallery = ({ onCelebrationStart, onCelebrationEnd }) => {
  const isMobile = useIsMobile();
  const targetRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start start", "end end"],
  });
  const [isMusicPlaying, setMusicPlaying] = useState(false);
  const [hasBeenCelebrated, setHasBeenCelebrated] = useState(false);

  const textOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const stackOpacity = useTransform(scrollYProgress, [0, 0.15], [1, 0]);
  const celebrationOpacity = useTransform(scrollYProgress, [0.95, 1], [0, 1]);
  const celebrationScale = useTransform(scrollYProgress, [0.95, 1], [0.5, 1.2]);

  useEffect(() => {
    return scrollYProgress.onChange((latest) => {
      if (latest > 0.98 && !isMusicPlaying) {
        onCelebrationStart();
        setMusicPlaying(true);
        setHasBeenCelebrated(true);
      } else if (latest < 0.95 && isMusicPlaying) {
        onCelebrationEnd();
        setMusicPlaying(false);
      }
    });
  }, [scrollYProgress, onCelebrationStart, onCelebrationEnd, isMusicPlaying]);

  return (
    <div ref={targetRef} className="relative h-[500vh]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute top-0 left-0 right-0 pt-16 md:pt-24 flex flex-col items-center text-center z-20 pointer-events-none px-4"
        >
          {/* ✅ Perubahan gradien di sini */}
          <h1 className="font-display text-4xl md:text-7xl bg-gradient-to-r from-medium-pink to-white-custom bg-clip-text text-transparent drop-shadow-xl">
            {hasBeenCelebrated
              ? "Semogaa suka yaa hehee..."
              : "Bingung mauu ngasih apaa hehee..."}
          </h1>
          <p className="font-body text-base md:text-lg text-white-custom mt-4 max-w-md drop-shadow-lg">
            {hasBeenCelebrated
              ? "Barakallahu fi umrik, sehat selaluu"
              : "Coba scroll ke bawah perlahan ya!"}
          </p>
        </motion.div>

        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          style={{ opacity: stackOpacity }}
        >
          <div className="relative w-[150px] h-[200px] md:w-[220px] md:h-[280px]">
            {photosData.map((photo, index) => (
              <div
                key={photo.id}
                className="absolute top-0 left-0 bg-white p-2 md:p-3 rounded-lg md:rounded-xl shadow-2xl flex flex-col items-center w-full"
                style={{
                  transform: `translateX(${
                    initialStackTransforms[index].x
                  }px) translateY(${
                    initialStackTransforms[index].y
                  }px) rotate(${
                    initialStackTransforms[index].rotate
                  }deg) scale(${isMobile ? 0.6 : 0.8})`,
                  zIndex: index,
                }}
              >
                <img
                  src={photo.url}
                  className="w-full h-36 md:h-56 object-cover rounded-md"
                />
                <p className="mt-2 font-body text-dark-pink text-center text-xs md:text-sm">
                  {photo.caption}
                </p>
              </div>
            ))}
          </div>
        </motion.div>

        {photosData.map((_, index) => (
          <Photo
            key={index}
            index={index}
            scrollYProgress={scrollYProgress}
            isMobile={isMobile}
          />
        ))}

        <motion.div
          style={{ opacity: textOpacity }}
          className="absolute bottom-10 left-0 right-0 flex justify-center animate-bounce z-20"
        >
          <span className="text-3xl">👇</span>
        </motion.div>

        <motion.div
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none z-30"
          style={{ opacity: celebrationOpacity }}
        >
          <ConfettiEffect active={true} recycle={true} />
          <motion.h1
            style={{ scale: celebrationScale, ...textOutlineStyle }}
            className="font-display text-5xl md:text-9xl text-white-custom text-center"
          >
            Happy Birthday!
          </motion.h1>
          <motion.h2
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ scale: celebrationScale, ...textOutlineStyle }}
            className="font-body text-3xl md:text-6xl text-white-custom mt-2"
          >
            Eighteen
          </motion.h2>
        </motion.div>
      </div>
    </div>
  );
};

export default HeroGallery;
