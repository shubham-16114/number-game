import { getRandom1to6 } from "../ranNum/ranNum.jsx";

export const validateInput = (input) => {
  const number = parseInt(input);

  if (isNaN(number) || number < 1 || number > 6) {
    return {
      isValid: false,
      message: "Please enter a number between 1 and 6",
    };
  }

  return {
    isValid: true,
    number: number,
  };
};

export const checkPlayerTurn = (userNumber, randomNumber) => {
  if (userNumber === randomNumber) {
    return {
      result: "endBotTurn",
      message: "Same number! Bot's turn ends! 🎯",
      scoreToAdd: userNumber,
      livesLost: 0,
    };
  } else {
    return {
      result: "loseLife",
      message: "Different numbers! You lose a life! 💔",
      scoreToAdd: 0,
      livesLost: 1,
    };
  }
};

export const checkBotTurn = (userNumber, randomNumber) => {
  if (userNumber === randomNumber) {
    return {
      result: "defeatBot",
      message: `You defeated bot! Same numbers: ${userNumber} 🎉`,
      scoreToAdd: userNumber,
      botLivesLost: 1,
    };
  } else {
    return {
      result: "botContinues",
      message: `Bot continues! Different numbers: You ${userNumber}, Random ${randomNumber} 🤖`,
      scoreToAdd: 0,
      botLivesLost: 0,
    };
  }
};

export const botPlay = () => {
  const botNumber = getRandom1to6();
  const randomNumber = getRandom1to6();

  if (botNumber === randomNumber) {
    return {
      result: "botWin",
      message: `Bot scored! Same numbers: ${botNumber} 🤖⚡`,
      scoreToAdd: botNumber,
      botNumber,
      randomNumber,
    };
  } else {
    return {
      result: "botFail",
      message: `Bot failed! Different numbers: Bot ${botNumber}, Random ${randomNumber} 🤖💥`,
      scoreToAdd: 0,
      botNumber,
      randomNumber,
    };
  }
};

export const checkGameWinner = (
  playerScore,
  botScore,
  playerLives,
  botLives,
  playerWins,
  botWins
) => {
  if (playerLives <= 0) {
    return {
      winner: "bot",
      message: `💀 Game Over! You ran out of lives! Bot Wins! Final Score - Bot: ${botScore}, You: ${playerScore}`,
      gameOver: true,
    };
  }

  if (botLives <= 0) {
    return {
      winner: "player",
      message: `🏆 You Win! Bot ran out of lives! Final Score - You: ${playerScore}, Bot: ${botScore}`,
      gameOver: true,
    };
  }

  if (playerWins >= 3) {
    return {
      winner: "player",
      message: `🏆 You Win! Defeated bot 3 times! Final Score - You: ${playerScore}, Bot: ${botScore}`,
      gameOver: true,
    };
  }

  if (botWins >= 3) {
    return {
      winner: "bot",
      message: `🤖 Bot Wins! Bot scored 3 times! Final Score - Bot: ${botScore}, You: ${playerScore}`,
      gameOver: true,
    };
  }

  return {
    winner: null,
    message: "",
    gameOver: false,
  };
};
