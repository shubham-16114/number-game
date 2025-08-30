import GameTitle from "./components/GameTitle.jsx";
import GameDisplay from "./components/GameDisplay.jsx";
import GameInput from "./components/GameInput.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";
import CoinFlip from "./components/CoinFlip.jsx";
import { useGameState } from "./components/useGameState.js";

function App() {
  const {
    userInput,
    gameResult,
    showResult,
    playerScore,
    botScore,
    currentTurn,
    playerLives,
    botLives,
    gamePhase,
    setUserInput,
    handleSubmit,
    handleCoinFlip,
    resetGame,
    nextRound,
    handleBotTurn,
  } = useGameState();

  return (
    <div className="bg-gray-100 h-screen w-screen flex items-center justify-center px-4">
      <div className="w-full max-w-xs space-y-4">
        <GameTitle />

        {gamePhase === "coinFlip" ? (
          <CoinFlip onFlipComplete={handleCoinFlip} />
        ) : (
          <>
            <ScoreBoard
              playerScore={playerScore}
              botScore={botScore}
              currentTurn={currentTurn}
              playerLives={playerLives}
              botLives={botLives}
            />

            <GameDisplay
              showResult={showResult}
              gameResult={gameResult}
              gamePhase={gamePhase}
              currentTurn={currentTurn}
              onPlayAgain={resetGame}
              onNextRound={nextRound}
              onBotTurn={handleBotTurn}
            />

            <GameInput
              userInput={userInput}
              onInputChange={setUserInput}
              onSubmit={handleSubmit}
              currentTurn={currentTurn}
            />
          </>
        )}
      </div>
    </div>
  );
}

export default App;
