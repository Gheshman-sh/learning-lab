/**
 *
 * Simple Rock-Paper-Scissors command-line game.
 *
 * Provides a playRound() loop to prompt the user for input, compare it
 * against a randomly chosen computer move, and keep score until the user
 * types "quit". Uses Node's readline interface for input/output.
 *
 * Exports/usage: run with `node index.js` from the project directory.
 */

const http = require('http');
const url = require('url');

let playerScore = 0;
let computerScore = 0;

const choices = ['rock', 'paper', 'scissors'];

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

function determineWinner(player, computer) {
  if (player === computer) return 'tie';
  if (
    (player === 'rock' && computer === 'scissors') ||
    (player === 'paper' && computer === 'rock') ||
    (player === 'scissors' && computer === 'paper')
  ) return 'player';
  return 'computer';
}

const html = `<!doctype html>
<html>
<head>
  <meta charset="utf-8">
  <title>Rock Paper Scissors</title>
  <link rel="stylesheet" href="/style.css">
</head>
<body>
  <div class="container">
    <h1>Rock Paper Scissors</h1>
    <div class="score">Player: <span id="p">0</span> — Computer: <span id="c">0</span></div>
    <div class="choices">
      <button data-choice="rock">Rock</button>
      <button data-choice="paper">Paper</button>
      <button data-choice="scissors">Scissors</button>
    </div>
    <div id="result" class="result"></div>
    <button id="reset" class="reset">Reset</button>
  </div>
  <script>
    async function play(choice){
      const res = await fetch('/play?choice='+choice);
      const data = await res.json();
      document.getElementById('p').textContent = data.playerScore;
      document.getElementById('c').textContent = data.computerScore;
      document.getElementById('result').textContent = data.message;
    }
    document.querySelectorAll('button[data-choice]').forEach(b=>{
      b.addEventListener('click', ()=> play(b.dataset.choice));
    });
    document.getElementById('reset').addEventListener('click', async ()=>{
      await fetch('/reset');
      document.getElementById('p').textContent = 0;
      document.getElementById('c').textContent = 0;
      document.getElementById('result').textContent = '';
    });
  </script>
</body>
</html>`;

const css = `body{font-family:Arial,Helvetica,sans-serif;background:#f4f7fb;color:#222;display:flex;align-items:center;justify-content:center;height:100vh;margin:0}
.container{background:#fff;padding:24px;border-radius:8px;box-shadow:0 6px 18px rgba(0,0,0,0.08);text-align:center;width:320px}
.choices{display:flex;justify-content:space-between;margin:16px 0}
.choices button{flex:1;margin:0 6px;padding:10px;border:0;border-radius:6px;background:#e9eef7;cursor:pointer}
.choices button:hover{background:#d6e2fb}
.score{font-weight:600}
.result{min-height:24px;margin-top:8px}
.reset{margin-top:12px;padding:8px 12px;border-radius:6px;border:0;background:#f3dede;color:#6b0000;cursor:pointer}`;

const server = http.createServer((req, res) => {
  const parsed = url.parse(req.url, true);
  if (parsed.pathname === '/') {
    res.writeHead(200, {'Content-Type':'text/html'});
    res.end(html);
    return;
  }
  if (parsed.pathname === '/style.css') {
    res.writeHead(200, {'Content-Type':'text/css'});
    res.end(css);
    return;
  }
  if (parsed.pathname === '/play') {
    const choice = (parsed.query.choice || '').toLowerCase();
    if (!choices.includes(choice)) {
      res.writeHead(400, {'Content-Type':'application/json'});
      res.end(JSON.stringify({error:'invalid choice'}));
      return;
    }
    const computerChoice = getComputerChoice();
    const result = determineWinner(choice, computerChoice);
    let message = `You chose ${choice}. Computer chose ${computerChoice}. `;
    if (result === 'player') { playerScore++; message += 'You win this round!'; }
    else if (result === 'computer') { computerScore++; message += 'Computer wins this round!'; }
    else message += "It's a tie!";
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({playerScore, computerScore, message}));
    return;
  }
  if (parsed.pathname === '/reset') {
    playerScore = 0; computerScore = 0;
    res.writeHead(200, {'Content-Type':'application/json'});
    res.end(JSON.stringify({ok:true}));
    return;
  }
  res.writeHead(404);
  res.end('Not found');
});

const port = process.env.PORT || 3000;
server.listen(port, ()=>{
  console.log(`Server running at http://localhost:${port}/`);
});