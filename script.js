// ===== Floating Hearts Background =====
const heartEmojis = ['💖', '💕', '💗', '💓', '💘', '💝', '🩷', '♥️', '🌸'];

function spawnHeart() {
  const bg = document.getElementById('heartsBg');
  const heart = document.createElement('span');
  heart.classList.add('floating-heart');
  heart.textContent = heartEmojis[Math.floor(Math.random() * heartEmojis.length)];
  heart.style.left = Math.random() * 100 + '%';
  heart.style.fontSize = (16 + Math.random() * 20) + 'px';
  heart.style.animationDuration = (6 + Math.random() * 8) + 's';
  heart.style.animationDelay = '0s';
  bg.appendChild(heart);

  setTimeout(() => heart.remove(), 14000);
}

setInterval(spawnHeart, 400);
// Spawn a few immediately
for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 200);

// ===== Screen Navigation =====
function nextScreen(num) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen' + num).classList.add('active');
}

// ===== The "No" Button Shenanigans =====
const noBtn = document.getElementById('noBtn');
const yesBtn = document.getElementById('yesBtn');
const noCounter = document.getElementById('noCounter');
let noAttempts = 0;

const noMessages = [
  "Are you sure? 🥺",
  "Really?? Think again... 😢",
  "Please don't do this to me 💔",
  "I'll be so sad... 😭",
  "My heart can't take this 💀",
  "PLEASE 🙏🥹",
  "I'll bring snacks... 🍕",
  "What if I say pretty please? 🌹",
  "You're breaking my heart 😩",
  "Okay but... what if yes? 👀",
  "The yes button is RIGHT THERE 👉",
  "I promise I'm fun!! 🎉",
  "Give me a chance! 🦋",
  "I'll even laugh at your jokes 😂",
  "FINAL ANSWER?? (say yes) 💖"
];

// Grow the yes button each time
const yesSizes = [
  { padding: '14px 36px', fontSize: '1.05rem' },
  { padding: '16px 42px', fontSize: '1.1rem' },
  { padding: '18px 48px', fontSize: '1.15rem' },
  { padding: '20px 54px', fontSize: '1.2rem' },
  { padding: '22px 60px', fontSize: '1.3rem' },
  { padding: '24px 66px', fontSize: '1.4rem' },
  { padding: '26px 72px', fontSize: '1.5rem' },
  { padding: '28px 78px', fontSize: '1.6rem' },
];

function getRandomPosition() {
  const card = noBtn.closest('.card');
  const cardRect = card.getBoundingClientRect();
  const btnRect = noBtn.getBoundingClientRect();

  // Keep it within the card boundaries
  const maxX = cardRect.width - btnRect.width - 20;
  const maxY = cardRect.height - btnRect.height - 20;

  const x = Math.random() * maxX - maxX / 2;
  const y = Math.random() * maxY - maxY / 2;

  return { x, y };
}

function handleNoHover() {
  noAttempts++;

  // Move the no button to a random spot
  const pos = getRandomPosition();
  noBtn.style.position = 'relative';
  noBtn.style.left = pos.x + 'px';
  noBtn.style.top = pos.y + 'px';

  // Show a pleading message
  const msgIndex = Math.min(noAttempts - 1, noMessages.length - 1);
  noCounter.textContent = noMessages[msgIndex];

  // Grow the yes button
  const sizeIndex = Math.min(noAttempts, yesSizes.length - 1);
  yesBtn.style.padding = yesSizes[sizeIndex].padding;
  yesBtn.style.fontSize = yesSizes[sizeIndex].fontSize;

  // After many attempts, make no button tiny
  if (noAttempts >= 5) {
    const scale = Math.max(0.3, 1 - noAttempts * 0.1);
    noBtn.style.transform = `scale(${scale})`;
    noBtn.style.opacity = Math.max(0.3, 1 - noAttempts * 0.08);
  }
}

// Works on both desktop hover and mobile touch
noBtn.addEventListener('mouseenter', handleNoHover);
noBtn.addEventListener('touchstart', function(e) {
  e.preventDefault();
  handleNoHover();
}, { passive: false });

// If they somehow manage to click it, still dodge
noBtn.addEventListener('click', function(e) {
  e.preventDefault();
  handleNoHover();
});

// ===== Yes Button! =====
function sayYes() {
  nextScreen(3);
  launchConfetti();
}

// ===== Confetti Celebration =====
function launchConfetti() {
  const colors = ['#ec407a', '#f06292', '#f48fb1', '#ff80ab', '#ff4081',
                  '#e91e63', '#fce4ec', '#ffeb3b', '#ff9800', '#8bc34a',
                  '#00bcd4', '#7c4dff'];

  function burst() {
    for (let i = 0; i < 30; i++) {
      const conf = document.createElement('div');
      conf.classList.add('confetti');
      conf.style.left = Math.random() * 100 + '%';
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.width = (6 + Math.random() * 8) + 'px';
      conf.style.height = (6 + Math.random() * 8) + 'px';
      conf.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
      conf.style.animationDuration = (2 + Math.random() * 3) + 's';
      conf.style.animationDelay = Math.random() * 0.5 + 's';
      document.body.appendChild(conf);

      setTimeout(() => conf.remove(), 5500);
    }
  }

  // Multiple bursts for extra celebration
  burst();
  setTimeout(burst, 300);
  setTimeout(burst, 700);
  setTimeout(burst, 1200);
}

// ===== Replay =====
function replay() {
  // Reset no button state
  noAttempts = 0;
  noBtn.style.position = 'relative';
  noBtn.style.left = '0';
  noBtn.style.top = '0';
  noBtn.style.transform = 'scale(1)';
  noBtn.style.opacity = '1';
  yesBtn.style.padding = '14px 36px';
  yesBtn.style.fontSize = '1.05rem';
  noCounter.textContent = '';

  nextScreen(1);
}
