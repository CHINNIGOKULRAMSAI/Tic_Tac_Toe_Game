// Ensure the DOM is ready before querying elements
document.addEventListener('DOMContentLoaded', () => {
  const boxes = document.querySelectorAll('.box');
  const resetBtn = document.getElementById('reset-btn');
  const newGameBtn = document.getElementById('new-game');
  const msgContainer = document.querySelector('.msg-container');
  const msg = document.querySelector('.msg');

  let turn = 'X';
  let gameOver = false;

  const winningPatterns = [
    [0,1,2],[3,4,5],[6,7,8], // rows
    [0,3,6],[1,4,7],[2,5,8], // cols
    [0,4,8],[2,4,6]          // diagonals
  ];

  function resetBoard() {
    boxes.forEach(b => {
      b.textContent = '';
      b.disabled = false;
    });
    turn = 'X';
    gameOver = false;
    msg.textContent = 'Winner';
    msgContainer.classList.add('hide');
  }

  function showWinner(winner) {
    msg.textContent = `Winner: ${winner}`;
    msgContainer.classList.remove('hide');
    boxes.forEach(b => (b.disabled = true));
    gameOver = true;
  }

  function checkWin() {
    const values = Array.from(boxes).map(b => b.textContent);
    for (const [a,b,c] of winningPatterns) {
      if (values[a] && values[a] === values[b] && values[b] === values[c]) {
        return values[a];
      }
    }
    return null;
  }

  function checkDraw() {
    return Array.from(boxes).every(b => b.textContent !== '');
  }

  boxes.forEach(box => {
    box.addEventListener('click', () => {
      if (box.textContent || gameOver) return;
      box.textContent = turn;

      const winner = checkWin();
      if (winner) {
        showWinner(winner);
        return;
      }

      if (checkDraw()) {
        msg.textContent = 'Draw!';
        msgContainer.classList.remove('hide');
        gameOver = true;
        return;
      }

      turn = turn === 'X' ? 'O' : 'X';
    });
  });

  // Wire up buttons (use optional chaining to avoid errors if not found)
  resetBtn?.addEventListener('click', resetBoard);
  newGameBtn?.addEventListener('click', resetBoard);
});
