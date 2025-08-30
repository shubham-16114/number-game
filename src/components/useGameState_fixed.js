import { useState } from "react";
import { getRandom1to6 } from "../ranNum/ranNum.jsx";
import {
  validateInput,
  checkPlayerTurn,
  checkBotTurn,
  botPlay,
  checkGameWinner,
} from "./GameLogic.js";

export const useGameState = () => {
  const [userInput, setUserInput] = useState("");
  const [gameResult, setGameResult] = useState("");
  const [showResult, setShowResult] = useState(false);
  const [playerScore, setPlayerScore] = useState(0);
  const [botScore, setBotScore] = useState(0);
  const [playerLives, setPlayerLives] = useState(3);
  const [botLives, setBotLives] = useState(3);
  const [playerWins, setPlayerWins] = useState(0);
  const [botWins, setBotWins] = useState(0);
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
      setGameResult("");
    }, 2000);
  };

  const handleSubmit = () => {
    const validation = validateInput(userInput);

    if (!validation.isValid) {
      setGameResult(validation.message);
      setShowResult(true);
      return;
    }

    const newRandomNumber = getRandom1to6();

    let result;
    if (currentTurn === "player") {
      result = checkPlayerTurn(validation.number, newRandomNumber);
      setGameResult(result.message);
      setShowResult(true);

      if (result.result === "endBotTurn") {
        setPlayerScore((prev) => prev + result.scoreToAdd);
        setPlayerWins((prev) => prev + 1);
        setCurrentTurn("player");
      } else if (result.result === "loseLife") {
        setPlayerLives((prev) => prev - 1);
        setCurrentTurn("bot");
        setGamePhase("botTurn");
      }
    } else {
      result = checkBotTurn(validation.number, newRandomNumber);
      setGameResult(result.message);
      setShowResult(true);

      if (result.result === "defeatBot") {
        setPlayerScore((prev) => prev + result.scoreToAdd);
        setBotLives((prev) => prev - 1);
        setCurrentTurn("player");
        setGamePhase("playing");
      }
    }

    setTimeout(() => {
      const gameStatus = checkGameWinner(
        playerScore + (result.scoreToAdd || 0),
        botScore,
        playerLives - (result.livesLost || 0),
        botLives - (result.botLivesLost || 0),
        playerWins + (result.result === "endBotTurn" ? 1 : 0),
        botWins
      );

      if (gameStatus.gameOver) {
        setGamePhase("gameOver");
        setGameResult(gameStatus.message);
      }
    }, 100);
  };

  const handleBotTurn = () => {
    const botResult = botPlay();
    setGameResult(botResult.message);
    setShowResult(true);

    if (botResult.result === "botWin") {
      setBotScore((prev) => prev + botResult.scoreToAdd);
      setBotWins((prev) => prev + 1);
    }

    setTimeout(() => {
      const gameStatus = checkGameWinner(
        playerScore,
        botScore + (botResult.scoreToAdd || 0),
        playerLives,
        botLives,
        playerWins,
        botWins + (botResult.result === "botWin" ? 1 : 0)
      );

      if (gameStatus.gameOver) {
        setGamePhase("gameOver");
        setGameResult(gameStatus.message);
      } else {
        setCurrentTurn("bot");
      }
    }, 100);
  };

  const resetGame = () => {
    setUserInput("");
    setGameResult("");
    setShowResult(false);
    setPlayerScore(0);
    setBotScore(0);
    setPlayerLives(3);
    setBotLives(3);
    setPlayerWins(0);
    setBotWins(0);
    setCurrentTurn("player");
    setGamePhase("coinFlip");
  };

  const nextRound = () => {
    setUserInput("");
    setGameResult("");
    setShowResult(false);

    if (gamePhase === "botTurn" && currentTurn === "bot") {
      handleBotTurn();
    }
  };

  return {
    userInput,
    gameResult,
    showResult,
    playerScore,
    botScore,
    playerLives,
    botLives,
    playerWins,
    botWins,
    currentTurn,
    gamePhase,
    setUserInput,
    handleSubmit,
    resetGame,
    nextRound,
    handleBotTurn,
    handleCoinFlip,
  };
};
