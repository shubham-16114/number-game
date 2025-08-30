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
      result: "loseLife",
      message: "Same number! You lose a life! 💔",
      playerScoreToAdd: 0,
      botScoreToAdd: 0,
      livesLost: 1,
    };
  } else {
    return {
      result: "playerScore",
      message: `Different numbers! You: ${userNumber}, Random: ${randomNumber} 🎯`,
      playerScoreToAdd: userNumber,
      botScoreToAdd: 0,
      livesLost: 0,
    };
  }
};

export const checkBotTurn = (userNumber, botNumber) => {
  if (userNumber === botNumber) {
    return {
      result: "loseLife",
      message: "Same number! Bot loses a life! 💔",
      playerScoreToAdd: 0,
      botScoreToAdd: 0,
      botLivesLost: 1,
    };
  } else {
    return {
      result: "botScore",
      message: `Different numbers! You: ${userNumber}, Bot: ${botNumber} 🤖🎯`,
      playerScoreToAdd: 0,
      botScoreToAdd: botNumber,
      botLivesLost: 0,
    };
  }
};
export const checkGameWinner = (
  playerScore,
  botScore,
  playerLives,
  botLives
) => {
  if (playerLives <= 0) {
    return {
      winner: "bot",
      message: `💀 Your turn ended! You ran out of lives! Now it's Bot's turn! Score - Bot: ${botScore}, You: ${playerScore}`,
      gameOver: false,
      switchTurn: true,
    };
  }

  if (botLives <= 0) {
    return {
      winner: "player",
      message: `🏆 You Win! Bot ran out of lives! Final Score - You: ${playerScore}, Bot: ${botScore}`,
      gameOver: true,
      switchTurn: false,
    };
  }

  return {
    winner: null,
    message: "",
    gameOver: false,
    switchTurn: false,
  };
};
