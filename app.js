"use strict";

function randomInt(a, b) {
  return Math.floor(Math.random() * (b - a + 1) + a);
}

function diceNum(dice) {
  const dices = ["D4", "D6", "D8", "D10", "D12", "D16", "D20"];

  if (!dices.includes(dice)) {
    return;
  }

  const num = Number(dice.replace("D", ""));

  const randomNum = randomInt(1, num);

  return randomNum;
}

console.log(diceNum("D10"));
