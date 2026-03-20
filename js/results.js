/* Results page - results.js */
let quizResults = { score: 0, total: 0, wrong: [] };

try {
  const saved = localStorage.getItem('quizResults');
  if (saved) quizResults = JSON.parse(saved);
} catch (e) {}

function renderResults() {
  const { score, total, wrong } = quizResults;
  const pct = total > 0 ? (score / total) * 100 : 0;

  document.getElementById('score-display').textContent = `${score}/${total}`;

  setTimeout(() => {
    document.getElementById('score-bar').style.width = pct + '%';
  }, 100);

  const msgEl = document.getElementById('result-msg');
  if (pct === 100) msgEl.innerHTML = 'Perfect score! 🌟';
  else if (pct >= 75) msgEl.innerHTML = 'Great job! Almost perfect! 🎉';
  else if (pct >= 50) msgEl.innerHTML = 'Good effort! Keep it up! 💪';
  else msgEl.innerHTML = 'Try again! You can do better! 🦋';

  const section = document.getElementById('wrong-section');
  if (wrong.length === 0) {
    section.style.display = 'none';
  } else {
    section.innerHTML = wrong.map(w =>
      `<div class="wrong-item"><strong>Correct:</strong> ${w.correct}</div>`
    ).join('');
  }

  if (pct >= 75) spawnConfetti();
}

function spawnConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  const colors = ['#c0392b','#f0d060','#2e7d4f','#d4601a','#1a1a1a'];
  const pieces = Array.from({ length: 80 }, () => ({
    x: Math.random() * canvas.width,
    y: -20 - Math.random() * 100,
    r: 4 + Math.random() * 6,
    d: 1.5 + Math.random() * 3,
    color: colors[Math.floor(Math.random() * colors.length)],
    tilt: Math.random() * 20 - 10,
    angle: 0
  }));

  let frame;
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.angle += 0.1;
      p.y += p.d;
      p.tilt = Math.sin(p.angle) * 14;
      ctx.beginPath();
      ctx.lineWidth = p.r / 2;
      ctx.strokeStyle = p.color;
      ctx.moveTo(p.x + p.tilt + p.r / 2, p.y);
      ctx.lineTo(p.x + p.tilt, p.y + p.r);
      ctx.stroke();
    });
    if (pieces.some(p => p.y < canvas.height + 30)) {
      frame = requestAnimationFrame(draw);
    }
  }
  draw();
  setTimeout(() => { cancelAnimationFrame(frame); ctx.clearRect(0, 0, canvas.width, canvas.height); }, 4000);
}

function retryQuiz() {
  window.location.href = 'selection.html';
}

renderResults();
