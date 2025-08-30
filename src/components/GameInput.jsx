// Game Input Component
const GameInput = ({ userInput, onInputChange, onSubmit, currentTurn }) => {
  const handleKeyPress = (e) => {
    if (e.key === "Enter") {
      onSubmit();
    }
  };

  return (
    <div className="space-y-2">
      <input
        type="number"
        value={userInput}
        onChange={(e) => onInputChange(e.target.value)}
        onKeyPress={handleKeyPress}
        placeholder={
          currentTurn === "player"
            ? "Enter your number (1-6)"
            : "Enter number to fight bot (1-6)"
        }
        min="1"
        max="6"
        className="w-full text-black p-2 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
      <button
        onClick={onSubmit}
        className="w-full p-2 bg-blue-500 text-white rounded hover:bg-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors"
      >
        {currentTurn === "player" ? "Submit" : "Fight Bot"}
      </button>
    </div>
  );
};

export default GameInput;
