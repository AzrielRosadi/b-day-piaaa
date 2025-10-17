import ReactConfetti from "react-confetti";
import { useWindowSize } from "react-use";

const ConfettiEffect = ({ active, recycle = false }) => {
  const { width, height } = useWindowSize();

  if (!active) return null;

  return (
    <ReactConfetti
      width={width}
      height={height}
      numberOfPieces={recycle ? 400 : 200}
      recycle={recycle}
      colors={["#FFD1DC", "#FF69B4", "#FFFFFF", "#F08080"]}
    />
  );
};

export default ConfettiEffect;
