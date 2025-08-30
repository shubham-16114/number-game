// Game logic functions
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

export const checkGameResult = (userNumber, randomNumber) => {
  if (userNumber === randomNumber) {
    return {
      result: "lose",
      message: "You Lost! 😢 Same number!",
      scoreToAdd: 0,
    };
  } else {
    return {
      result: "win",
      message: "You Won! 🎉 Different numbers!",
      scoreToAdd: userNumber,
    };
  }
};

export const botPlay = () => {
  const botNumber = getRandom1to6();
  const randomNumber = getRandom1to6();

  if (botNumber === randomNumber) {
    return {
      result: "lose",
      message: `Bot Lost! 🤖😢 Bot: ${botNumber}, Random: ${randomNumber}`,
      scoreToAdd: 0,
      botNumber,
      randomNumber,
    };
  } else {
    return {
      result: "win",
      message: `Bot Won! 🤖🎉 Bot: ${botNumber}, Random: ${randomNumber}`,
      scoreToAdd: botNumber,
      botNumber,
      randomNumber,
    };
  }
};

export const checkFinalWinner = (playerScore, botScore) => {
  if (playerScore > botScore) {
    return {
      winner: "player",
      message: `🏆 You Win the Game! Final Score - You: ${playerScore}, Bot: ${botScore}`,
    };
  } else if (botScore > playerScore) {
    return {
      winner: "bot",
      message: `🤖 Bot Wins the Game! Final Score - Bot: ${botScore}, You: ${playerScore}`,
    };
  } else {
    return {
      winner: "tie",
      message: `🤝 It's a Tie! Final Score - You: ${playerScore}, Bot: ${botScore}`,
    };
  }
};
