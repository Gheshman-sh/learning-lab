/**
 * /doc
 * Simple Rock-Paper-Scissors command-line game.
 *
 * Provides a playRound() loop to prompt the user for input, compare it
 * against a randomly chosen computer move, and keep score until the user
 * types "quit". Uses Node's readline interface for input/output.
 *
 * Exports/usage: run with `node index.js` from the project directory.
 */
const readline = require('readline');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

let playerScore = 0;
let computerScore = 0;

const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(player, computer) {
  if (player === computer) {
    return 'tie';
  }
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) {
    return 'player';
  }
  return 'computer';
}

function playRound() {
  rl.question('Enter your choice (rock/paper/scissors) or "quit" to exit: ', (input) => {
    const playerChoice = input.toLowerCase().trim();

    if (playerChoice === 'quit') {
      console.log('\n--- Final Score ---');
      console.log(`Player: ${playerScore}`);
      console.log(`Computer: ${computerScore}`);
      rl.close();
      return;
    }

    if (!choices.includes(playerChoice)) {
      console.log('Invalid choice. Please enter rock, paper, or scissors.\n');
      playRound();
      return;
    }

    const computerChoice = getComputerChoice();
    const result = determineWinner(playerChoice, computerChoice);

    console.log(`\nYou chose: ${playerChoice}`);
    console.log(`Computer chose: ${computerChoice}`);

    if (result === 'player') {
      playerScore++;
      console.log('You win this round!');
    } else if (result === 'computer') {
      computerScore++;
      console.log('Computer wins this round!');
    } else {
      console.log("It's a tie!");
    }

    console.log(`Score - Player: ${playerScore}, Computer: ${computerScore}\n`);
    playRound();
  });
}

playRound();