'use strict';

const check = document.querySelector('.check');
const again = document.querySelector('.again');
const message = document.querySelector('.message');
const score = document.querySelector('.score');
const number = document.querySelector('.number');
const highscore = document.querySelector('.highscore');
const tried = document.querySelector('.tried');
let secretNumber = Math.trunc(Math.random() * 20) + 1;
number.value = secretNumber;

let scoreA, highscoreA, triedA, plaing;
scoreA = 20;
highscoreA = 0;
triedA = 0;
plaing = true;

function checkOptional() {
  if (plaing) {
    const guess = Number(document.querySelector('.guess').value);

    if (!guess) {
      message.textContent = 'There is no number...';
    } else if (guess === secretNumber) {
      message.textContent = 'You Win🏆';
      document.querySelector('body').style.backgroundColor = '#60b347';
      number.style.width = '30rem';
      number.textContent = guess;

      if (scoreA > highscoreA) {
        highscoreA = scoreA;
        highscore.textContent = highscoreA;
      }
    } else if (guess !== secretNumber) {
      scoreA--;
      score.textContent = scoreA;
      guess > secretNumber
        ? (message.textContent = 'Too High')
        : (message.textContent = 'Too Low');

      if (scoreA <= 0) {
        message.textContent = 'You Lose';
        document.querySelector('body').style.backgroundColor = 'red';
        plaing = false;
        highscore.textContent = 0;
        tried.textContent = 0;
        document.querySelector('.gmn').textContent = 'Try Again';
      }
    }
  }
}

function resestGame() {
  secretNumber = Math.trunc(Math.random() * 20) + 1;
  number.value = secretNumber;
  number.textContent = '?';
  scoreA = 20;
  score.textContent = scoreA;
  number.style.width = '15rem';
  document.querySelector('body').style.backgroundColor = '#000000';
  triedA++;
  tried.textContent = triedA;
  document.querySelector('.guess').value = '';
  document.querySelector('.gmn').textContent = 'Guess My Number!';
  message.textContent = 'Start guessing...';
}

// Check button
check.addEventListener('click', checkOptional);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Enter') {
    checkOptional();
  } else {
  }
});

// Again button
again.addEventListener('click', resestGame);
document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape') {
    resestGame();
  } else {
  }
});
