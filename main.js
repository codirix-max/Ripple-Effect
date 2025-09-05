const stage = document.getElementById('stage');
let tapCount = 0;
let cracked = false;

function playBeep() {
  const ctx = new(window.AudioContext || window.webkitAudioContext)();
  const oscillator = ctx.createOscillator();
  const gainNode = ctx.createGain();
  oscillator.type = 'sine';
  oscillator.frequency.setValueAtTime(440, ctx.currentTime);
  oscillator.connect(gainNode);
  gainNode.connect(ctx.destination);
  oscillator.start();
  gainNode.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 1);
  oscillator.stop(ctx.currentTime + 1);
}

function randomColor() {
  const r = Math.floor(Math.random() * 256);
  const g = Math.floor(Math.random() * 256);
  const b = Math.floor(Math.random() * 256);
  return `rgba(${r}, ${g}, ${b}, 1)`;
}

stage.addEventListener('pointerdown', (e) => {
  tapCount++;
  spawnRipple(e.clientX, e.clientY);
  playBeep();
  if (tapCount >= 20 && !cracked) {
    triggerCrack();
  }
});

document.addEventListener('keydown', (e) => {
  if (e.key === ' ' || e.key === 'Enter') {
    tapCount++;
    const rect = stage.getBoundingClientRect();
    spawnRipple(rect.left + rect.width / 2, rect.top + rect.height / 2);
    playBeep();
    if (tapCount >= 20 && !cracked) {
      triggerCrack();
    }
  }
});

function spawnRipple(x, y) {
  const r = document.createElement('span');
  r.className = 'ripple';
  r.style.left = x + 'px';
  r.style.top = y + 'px';
  const color = randomColor();
  r.style.background = `radial-gradient(circle at 50% 50%,
        ${color} 0%,
        ${color.replace('1)', '0.8)')} 30%,
        ${color.replace('1)', '0.4)')} 60%,
        ${color.replace('1)', '0)')} 100%)`;
  document.body.appendChild(r);
  r.addEventListener('animationend', () => r.remove());
}

function triggerCrack() {
  cracked = true;
  const crack = document.createElement('div');
  crack.className = 'crack-overlay';
  document.body.appendChild(crack);
  setTimeout(() => crack.remove(), 5000);
}