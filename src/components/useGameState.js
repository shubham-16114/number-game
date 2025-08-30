import { useState } from "react";
import { getRandom1to6 } from "../ranNum/ranNum.jsx";
import { validateInput, checkPlayerTurn, checkBotTurn } from "./GameLogic.js";

export const useGameState = () => {
  const [userInput, setUserInput] = useState("");
  const [gameResult, setGameResult] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [playerLives, setPlayerLives] = useState(3);
  const [botLives, setBotLives] = useState(3);
  const [currentTurn, setCurrentTurn] = useState("player");
  const [gamePhase, setGamePhase] = useState("coinFlip");

  const handleCoinFlip = (winner) => {
    setCurrentTurn(winner);
    setGamePhase("playing");
    setGameResult(
      `${winner === "player" ? "Heads! You" : "Tails! Bot"} go first! 🎯`
    );
    setShowResult(true);

    setTimeout(() => {
      setShowResult(false);
    }, 2000);
  };

  const handleSubmit = () => {
    const validation = validateInput(userInput);
    if (!validation.isValid) {
      setGameResult(validation.message);
      setShowResult(true);
      return;
    }

    const userNumber = validation.number;

    if (currentTurn === "player") {
      const randomNumber = getRandom1to6();
      const result = checkPlayerTurn(userNumber, randomNumber);

      setGameResult(result.message);
      setPlayerScore((prev) => prev + result.playerScoreToAdd);

      if (result.livesLost > 0) {
        setPlayerLives((prev) => {
          const newLives = Math.max(0, prev - result.livesLost);
          if (newLives <= 0) {
            setTimeout(() => {
              setCurrentTurn("bot");
              setGameResult("💀 You ran out of lives! Bot's turn now!");
              setShowResult(true);
            }, 1000);
          }
          return newLives;
        });
      }
    } else {
      const botNumber = getRandom1to6();
      const result = checkBotTurn(userNumber, botNumber);

      setGameResult(result.message);
      setBotScore((prev) => prev + result.botScoreToAdd);

      if (result.botLivesLost > 0) {
        setBotLives((prev) => {
          const newBotLives = Math.max(0, prev - result.botLivesLost);
          if (newBotLives <= 0) {
            setTimeout(() => {
              setGamePhase("gameOver");
              setGameResult(
                `🏆 You Win! Bot ran out of lives! Final Score - You: ${playerScore}, Bot: ${botScore}`
              );
            }, 1000);
          }
          return newBotLives;
        });
      }
    }

    setShowResult(true);
  };

  const handleBotTurn = () => {
    setTimeout(() => {
      const botNumber = getRandom1to6();
      const randomNumber = getRandom1to6();
      const result = checkBotTurn(botNumber, randomNumber);

      setGameResult(
        `Bot played ${botNumber} vs Random ${randomNumber}. ${result.message}`
      );
      setBotScore((prev) => prev + result.botScoreToAdd);

      if (result.botLivesLost > 0) {
        setBotLives((prev) => {
          const newBotLives = Math.max(0, prev - result.botLivesLost);
          if (newBotLives <= 0) {
            setGamePhase("gameOver");
            setGameResult(
              `🏆 You Win! Bot ran out of lives! Final Score - You: ${playerScore}, Bot: ${botScore}`
            );
          } else {
            setCurrentTurn("player");
          }
          return newBotLives;
        });
      }

      setShowResult(true);
    }, 1000);
  };

  const resetGame = () => {
    setUserInput("");
    setGameResult("");
    setShowResult(false);
    setPlayerScore(0);
    setBotScore(0);
    setPlayerLives(3);
    setBotLives(3);
    setCurrentTurn("player");
    setGamePhase("coinFlip");
  };

  const nextRound = () => {
    setUserInput("");
    setGameResult("");
    setShowResult(false);
  };

  return {
    userInput,
    gameResult,
    showResult,
    playerScore,
    botScore,
    playerLives,
    botLives,
    currentTurn,
    gamePhase,
    setUserInput,
    handleSubmit,
    handleCoinFlip,
    resetGame,
    nextRound,
    handleBotTurn,
  };
};
