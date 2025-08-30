const GameDisplay = ({
  showResult,
  gameResult,
  gamePhase,
  currentTurn,
  onPlayAgain,
  onNextRound,
}) => {
  return (
    <div className="p-4 h-96 bg-white rounded shadow text-center flex flex-col items-center justify-center">
      {!showResult ? (
        <>
          {currentTurn === "player" ? (
            <>
              <p className="text-gray-700 mb-4 text-2xl font-bold">
                Your Turn! 👤
              </p>
              <p className="text-sm text-gray-500">
                Enter any number (1-6). Different = You score! Same = You lose
                life!
              </p>
            </>
          ) : (
            <>
              <p className="text-gray-700 mb-4 text-2xl font-bold">
                Bot's Turn! 🤖
              </p>
              <p className="text-sm text-gray-500">
                Enter the SAME number as the bot to defeat it!
              </p>
              <p className="text-xs text-gray-400 mt-2">
                Same = Bot loses life, Different = Bot scores
              </p>
            </>
          )}
        </>
      ) : (
        <>
          <p
            className={`text-lg font-semibold mb-4 ${
              gameResult.includes("Win") || gameResult.includes("🏆")
                ? "text-green-600"
                : gameResult.includes("💔") || gameResult.includes("💀")
                ? "text-red-600"
                : "text-blue-600"
            }`}
          >
            {gameResult}
          </p>

          {gamePhase === "gameOver" ? (
            <button
              onClick={onPlayAgain}
              className="px-6 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition-colors"
            >
              New Game
            </button>
          ) : (
            <button
              onClick={onNextRound}
              className="px-6 py-2 bg-green-500 text-white rounded hover:bg-green-600 transition-colors"
            >
              Continue
            </button>
          )}
        </>
      )}
    </div>
  );
};

export default GameDisplay;
