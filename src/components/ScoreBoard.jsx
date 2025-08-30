const ScoreBoard = ({
  playerScore,
  botScore,
  currentTurn,
  playerLives,
  botLives,
}) => {
  return (
    <div className="p-4 bg-white rounded shadow">
      <h2 className="text-center text-lg font-semibold text-gray-800 mb-3">
        Score Board
      </h2>

      <div className="flex justify-between items-center">
        <div
          className={`text-center p-2 rounded ${
            currentTurn === "player"
              ? "bg-blue-100 border-2 border-blue-500"
              : "bg-gray-50"
          }`}
        >
          <div className="text-sm font-medium text-gray-600">You 👤</div>
          <div className="text-xl font-bold text-blue-600">{playerScore}</div>
          <div className="text-xs text-gray-500">❤️ {playerLives} lives</div>
          {currentTurn === "player" && (
            <div className="text-xs text-blue-500">Your Turn</div>
          )}
        </div>

        <div className="text-2xl">VS</div>

        <div
          className={`text-center p-2 rounded ${
            currentTurn === "bot"
              ? "bg-red-100 border-2 border-red-500"
              : "bg-gray-50"
          }`}
        >
          <div className="text-sm font-medium text-gray-600">Bot 🤖</div>
          <div className="text-xl font-bold text-red-600">{botScore}</div>
          <div className="text-xs text-gray-500">❤️ {botLives} lives</div>
          {currentTurn === "bot" && (
            <div className="text-xs text-red-500">Bot's Turn</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
