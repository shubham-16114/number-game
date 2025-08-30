import { useState } from "react";

const CoinFlip = ({ onFlipComplete }) => {
  const [isFlipping, setIsFlipping] = useState(false);
  const [result, setResult] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const flipCoin = () => {
    setIsFlipping(true);
    setShowResult(false);
    setResult(null);

    setTimeout(() => {
      const coinResult = Math.random() < 0.5 ? "heads" : "tails";
      const winner = coinResult === "heads" ? "player" : "bot";

      setResult(coinResult);
      setIsFlipping(false);
      setShowResult(true);

      setTimeout(() => {
        onFlipComplete(winner);
      }, 2000);
    }, 2000);
  };

  return (
    <div className="flex flex-col items-center justify-center space-y-6 p-8">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Who Goes First? 🪙
      </h2>

      <div className="text-center space-y-2 mb-6">
        <p className="text-lg text-gray-600">Heads = You start 👤</p>
        <p className="text-lg text-gray-600">Tails = Bot starts 🤖</p>
      </div>

      {/* Coin Animation */}
      <div className="relative">
        <div
          className={`w-32 h-32 rounded-full border-4 border-yellow-400 shadow-lg flex items-center justify-center text-4xl font-bold transition-transform duration-200 ${
            isFlipping ? "animate-flip" : ""
          }`}
          style={{
            background:
              result === "heads" || (!isFlipping && !showResult)
                ? "linear-gradient(135deg, #ffd700 0%, #ffed4a 50%, #f59e0b 100%)"
                : "linear-gradient(135deg, #c0392b 0%, #e74c3c 50%, #ec7063 100%)",
          }}
        >
          {!isFlipping && !showResult && (
            <div className="text-center">
              <div className="text-2xl">👑</div>
              <div className="text-xs font-bold text-gray-800">HEADS</div>
            </div>
          )}

          {!isFlipping && showResult && result === "heads" && (
            <div className="text-center">
              <div className="text-3xl">👑</div>
              <div className="text-sm font-bold text-gray-800">HEADS</div>
            </div>
          )}

          {!isFlipping && showResult && result === "tails" && (
            <div className="text-center">
              <div className="text-3xl">🦅</div>
              <div className="text-sm font-bold text-white">TAILS</div>
            </div>
          )}

          {isFlipping && (
            <div className="text-center animate-pulse">
              <div className="text-2xl">🪙</div>
            </div>
          )}
        </div>
      </div>

      {/* Result Display */}
      {showResult && (
        <div className="text-center space-y-2 animate-bounce">
          <p className="text-3xl font-bold">
            {result === "heads" ? "HEADS! 👑" : "TAILS! 🦅"}
          </p>
          <p className="text-xl text-gray-600">
            {result === "heads" ? "You go first!" : "Bot goes first!"}
          </p>
        </div>
      )}

      {/* Flip Button */}
      {!isFlipping && !showResult && (
        <button
          onClick={flipCoin}
          className="px-8 py-3 bg-yellow-500 text-white text-xl font-bold rounded-lg hover:bg-yellow-600 transition-colors shadow-lg"
        >
          Flip Coin! 🪙
        </button>
      )}

      {/* Flipping Status */}
      {isFlipping && (
        <p className="text-lg text-gray-600 animate-pulse">
          Flipping coin... 🌟
        </p>
      )}

      {/* Custom CSS for realistic coin flip */}
      <style jsx>{`
        @keyframes flip {
          0% {
            transform: rotateY(0deg) rotateX(0deg);
          }
          25% {
            transform: rotateY(90deg) rotateX(180deg);
          }
          50% {
            transform: rotateY(180deg) rotateX(360deg);
          }
          75% {
            transform: rotateY(270deg) rotateX(540deg);
          }
          100% {
            transform: rotateY(360deg) rotateX(720deg);
          }
        }

        .animate-flip {
          animation: flip 0.15s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default CoinFlip;
