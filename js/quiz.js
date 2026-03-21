/* ══════════════════════════════════════
   Quiz Logic — quiz.js
══════════════════════════════════════ */

let currentSubject = null;
let currentQuestionIndex = 0;
let score = 0;
let wrongAnswers = [];

// Initialize Quiz
window.addEventListener('load', () => {
  const params = new URLSearchParams(window.location.search);
  const subjectId = params.get('subject');
  
  currentSubject = subjects.find(s => s.id === subjectId) || subjects[0];
  
  loadQuestion();
  updateProgress();
});

function loadQuestion() {
  const question = currentSubject.questions[currentQuestionIndex];
  const optionsContainer = document.getElementById('options');
  
  // Update Title and Subtitle (Separate question from title)
  const titleEl = document.querySelector('.title');
  if (titleEl.innerHTML !== 'Quiz<br>Session') {
    titleEl.innerHTML = 'Quiz<br>Session';
  }

  // Find or create subtitle for the question text
  let subTitleEl = document.querySelector('.subtitle');
  if (!subTitleEl) {
     subTitleEl = document.createElement('p');
     subTitleEl.className = 'subtitle';
     titleEl.after(subTitleEl);
  }
  subTitleEl.textContent = question.q;
  
  // Clear and Render Options
  optionsContainer.innerHTML = '';
  question.options.forEach((opt, idx) => {
    const isRed = idx % 2 === 0;
    const sideClass = isRed ? 'red-left' : 'cream-right';
    const letter = String.fromCharCode(65 + idx);
    
    const optionEl = document.createElement('div');
    optionEl.className = `option ${sideClass}`;
    optionEl.dataset.index = idx;
    
    optionEl.innerHTML = `
      <div class="option-inner" data-letter="${letter}">
        <span class="opt-label">${opt}</span>
      </div>
    `;
    
    optionEl.addEventListener('click', (e) => handleSelect(idx, e, optionEl));
    optionsContainer.appendChild(optionEl);
  });

  animateOptions();
}

function handleSelect(selectedIndex, event, element) {
  // Prevent multiple clicks
  if (document.querySelector('.option.selected')) return;

  // ── Ripple effect ──
  if (event && element) {
      const inner = element.querySelector('.option-inner');
      const ripple = document.createElement('span');
      ripple.classList.add('ripple');
      const rect = inner.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = (event.clientX - rect.left - size / 2) + 'px';
      ripple.style.top  = (event.clientY - rect.top  - size / 2) + 'px';
      inner.appendChild(ripple);
      ripple.addEventListener('animationend', () => ripple.remove());

      // ── Shake effect ──
      element.classList.remove('shaking');
      void element.offsetWidth; // force reflow
      element.classList.add('shaking');
  }

  const question = currentSubject.questions[currentQuestionIndex];
  const isCorrect = selectedIndex === question.correct;
  
  if (isCorrect) {
    score++;
  } else {
    wrongAnswers.push({
      question: question.q,
      correct: question.options[question.correct]
    });
  }

  // Visual feedback
  const options = document.querySelectorAll('.option');
  options.forEach((opt, idx) => {
    opt.classList.remove('selected', 'highlighted');
    if (idx === selectedIndex) {
      opt.classList.add('selected');
    }
  });

  // Move to next question after delay
  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < currentSubject.questions.length) {
      loadQuestion();
      updateProgress();
    } else {
      finishQuiz();
    }
  }, 600);
}

function updateProgress() {
  const total = currentSubject.questions.length;
  const progress = (currentQuestionIndex / total) * 100;
  document.getElementById('progressFill').style.width = progress + '%';
  document.getElementById('progressLabel').textContent = Math.round(progress) + '%';
}

function finishQuiz() {
  const results = {
    score: score,
    total: currentSubject.questions.length,
    wrong: wrongAnswers
  };
  localStorage.setItem('quizResults', JSON.stringify(results));
  window.location.href = 'results.html';
}

function animateOptions() {
  const options = document.querySelectorAll('.option');
  options.forEach((opt, i) => {
    opt.style.opacity = '0';
    opt.style.transform = 'translateY(20px)';
    setTimeout(() => {
      opt.style.transition = 'all 0.4s ease';
      opt.style.opacity = '1';
      opt.style.transform = 'translateY(0)';
    }, 100 * i);
  });
}

/* ── Home button sticky ── */
const homeSticky = document.querySelector('.sticky');
if (homeSticky) {
  homeSticky.style.cursor = 'pointer';
  homeSticky.addEventListener('click', () => {
    window.location.href = 'selection.html';
  });
}
