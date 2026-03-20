/* Landing page logic - landing.js */
/* DOM references */
const overlay = document.getElementById('overlay');
const stage = document.getElementById('cardStage');
const stepLabel = document.getElementById('stepLabel');
const dotEls = document.querySelectorAll('.dot');

let step = 0;
let busy = false;

function updateDots(i) {
  dotEls.forEach((d, idx) => d.classList.toggle('active', idx === i));
}

function makeCard(i) {
  const s = subjects[i];
  const isLast = (i === subjects.length - 1);
  const div = document.createElement('div');

  div.className = `stage-card ${s.cls}`;
  div.innerHTML = `
    <div class="sc-tag">${s.tag}</div>
    <div class="sc-subject">${s.name.replace('\n', '<br>')}</div>
    <div class="sc-rule"></div>
    <div class="sc-desc">${s.desc}</div>
    <div class="sc-footer">
      <span class="sc-code">${isLast ? 'tap to close' : 'tap for next'}</span>
      <span class="sc-next">${isLast ? '↩ back' : '▸'}</span>
    </div>`;

  div.addEventListener('click', nextCard);
  return div;
}

function openCard(startIndex) {
  step = startIndex;
  stage.innerHTML = '';

  const card = makeCard(step);
  card.classList.add('enter-right');
  stage.appendChild(card);

  stepLabel.textContent = `Subject ${step + 1} of ${subjects.length}`;
  updateDots(step);
  overlay.classList.add('open');
}

function nextCard() {
  if (busy) return;

  if (step === subjects.length - 1) {
    closeOverlay();
    return;
  }

  busy = true;
  const current = stage.querySelector('.stage-card');
  current.classList.add('exit-left');

  setTimeout(() => {
    current.remove();
    step++;

    const next = makeCard(step);
    next.classList.add('enter-right');
    stage.appendChild(next);

    stepLabel.textContent = `Subject ${step + 1} of ${subjects.length}`;
    updateDots(step);
    busy = false;
  }, 280);
}

function closeOverlay() {
  const current = stage.querySelector('.stage-card');
  if (current) {
    current.classList.add('exit-right');
    setTimeout(() => {
      overlay.classList.remove('open');
      stage.innerHTML = '';
    }, 280);
  } else {
    overlay.classList.remove('open');
  }
}

document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && overlay.classList.contains('open')) {
    closeOverlay();
  }
});

function handleStart() {
  const btn = document.querySelector('.btn-start');
  btn.textContent = "Let's go! 🚀";
  btn.style.background = '#D94F2B';
  btn.style.color = '#fff';
  btn.classList.add('loading');

  setTimeout(() => {
    window.location.href = 'selection.html';
  }, 600);
}
