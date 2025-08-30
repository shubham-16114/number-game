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

      if (result.result === "bothScore") {
        setPlayerScore((prev) => prev + result.playerScoreToAdd);
        setBotScore((prev) => prev + result.botScoreToAdd);
        setCurrentTurn("bot");
        setGamePhase("botTurn");
      } else if (result.result === "loseLife") {
        setPlayerLives((prev) => prev - 1);
        setCurrentTurn("bot");
        setGamePhase("botTurn");
      }
    } else {
      // Bot's turn - you need to match bot's number to defeat it
      const botResult = botPlay();
      result = checkBotTurn(validation.number, botResult.botNumber);
      setGameResult(result.message);
      setShowResult(true);

      if (result.result === "defeatBot") {
        setPlayerScore((prev) => prev + result.playerScoreToAdd);
        setBotLives((prev) => prev - 1);
        setCurrentTurn("player");
        setGamePhase("playing");
      } else {
        // Bot continues, apply bot's turn result
        if (botResult.result === "botLoseLife") {
          setBotLives((prev) => prev - 1);
        } else if (botResult.result === "botBothScore") {
          setPlayerScore((prev) => prev + botResult.playerScoreToAdd);
          setBotScore((prev) => prev + botResult.botScoreToAdd);
        }
        setCurrentTurn("player");
        setGamePhase("playing");
      }
    }

    setTimeout(() => {
      const gameStatus = checkGameWinner(
        playerScore + (result.playerScoreToAdd || 0),
        botScore + (result.botScoreToAdd || 0),
        playerLives - (result.livesLost || 0),
        botLives - (result.botLivesLost || 0)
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

    if (botResult.result === "botLoseLife") {
      setBotLives((prev) => prev - 1);
    } else if (botResult.result === "botBothScore") {
      setPlayerScore((prev) => prev + botResult.playerScoreToAdd);
      setBotScore((prev) => prev + botResult.botScoreToAdd);
    }

    setTimeout(() => {
      const gameStatus = checkGameWinner(
        playerScore + (botResult.playerScoreToAdd || 0),
        botScore + (botResult.botScoreToAdd || 0),
        playerLives,
        botLives - (botResult.botLivesLost || 0)
      );

      if (gameStatus.gameOver) {
        setGamePhase("gameOver");
        setGameResult(gameStatus.message);
      } else {
        setCurrentTurn("player");
        setGamePhase("playing");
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
