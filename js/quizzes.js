/* ============================================================
   TAR1Q — FAN QUIZZES JAVASCRIPT (quizzes.js)
   ============================================================ */

// ── QUIZ DATA ─────────────────────────────────────────────────

const QUIZZES = {
  beginner: {
    label: 'Beginner Fan',
    icon: '🎵',
    questions: [
      {
        category: 'The Basics',
        text: 'What is TAR1Q signed to?',
        options: ['Mavins Records', 'Chocolate City Music', 'YBNL Nation', 'Aristokrat Records'],
        correct: 1,
        explanation: 'TAR1Q is signed to Chocolate City Music, one of Nigeria\'s most iconic labels.',
      },
      {
        category: 'The Basics',
        text: 'What city was TAR1Q born in?',
        options: ['Lagos', 'Abuja', 'Benin City', 'Port Harcourt'],
        correct: 2,
        explanation: 'TAR1Q was born in Benin City, Edo State.',
      },
      {
        category: 'Music',
        text: 'What was TAR1Q\'s debut EP called?',
        options: ['ALL I FELT', 'Okada Airlines', 'Son of the Moon', 'Feelings EP'],
        correct: 2,
        explanation: 'Son of the Moon was TAR1Q\'s debut EP, released in 2022.',
      },
      {
        category: 'Music',
        text: 'Which song featured both Blaqbonez and Ria Sean?',
        options: ['Away', 'Jigga', 'bE mInE', 'sIgNaLs'],
        correct: 2,
        explanation: 'bE mInE from Son of the Moon features Blaqbonez and Ria Sean.',
      },
      {
        category: 'Music',
        text: 'What year did Okada Airlines drop?',
        options: ['2022', '2023', '2024', '2025'],
        correct: 2,
        explanation: 'Okada Airlines was released in 2024.',
      },
      {
        category: 'Music',
        text: 'How many tracks are on Okada Airlines?',
        options: ['6', '7', '8', '10'],
        correct: 2,
        explanation: 'Okada Airlines has 8 tracks.',
      },
      {
        category: 'Collabs',
        text: 'Who featured on TAR1Q\'s hit single "Jigga"?',
        options: ['Blaqbonez', 'Khaid', 'Young Jonn', 'Davido'],
        correct: 1,
        explanation: 'Jigga features Khaid, one of the most-streamed collaborations of TAR1Q\'s career.',
      },
      {
        category: 'Style',
        text: 'What genre blend best describes TAR1Q\'s sound?',
        options: ['Afrobeats & R&B', 'Amapiano & Hip-Hop', 'Afrobeat & Reggae', 'Pop & Soul'],
        correct: 0,
        explanation: 'TAR1Q blends Afrobeats with R&B, Hip-Hop and Pop in a style he calls "Afro-rhythm".',
      },
      {
        category: 'The Basics',
        text: 'What is TAR1Q\'s real first name?',
        options: ['Tariq', 'Temitope', 'Tunde', 'Tobi'],
        correct: 1,
        explanation: 'TAR1Q\'s full name is Oluokun Temitope Tariq.',
      },
      {
        category: 'Music',
        text: 'Which EP came before Okada Airlines?',
        options: ['Son of the Moon', 'ALL I FELT', 'Free EP', 'Signals EP'],
        correct: 1,
        explanation: 'ALL I FELT (2023) came between Son of the Moon (2022) and Okada Airlines (2024).',
      },
    ],
  },

  'true-fan': {
    label: 'True Fan',
    icon: '🏅',
    questions: [
      {
        category: 'Deep Cuts',
        text: 'What notable track on Okada Airlines is described as an emotional standout?',
        options: ['Italy', 'Bus Stop', 'Zuko', 'Livin\' Soul'],
        correct: 2,
        explanation: 'Zuko is widely regarded as the emotional centrepiece of Okada Airlines.',
      },
      {
        category: 'Biography',
        text: 'At what age did TAR1Q discover his love for music?',
        options: ['10', '12', '14', '16'],
        correct: 1,
        explanation: 'TAR1Q discovered his love for music at age 12.',
      },
      {
        category: 'Biography',
        text: 'TAR1Q has a Yoruba father. Where did he move from before pursuing music in Lagos?',
        options: ['Abuja', 'Ogun State', 'Delta State', 'Kano'],
        correct: 2,
        explanation: 'TAR1Q moved from Delta State back to Lagos in 2020 before pursuing music full time.',
      },
      {
        category: 'Music',
        text: 'What are the notable tracks on ALL I FELT?',
        options: [
          'Jigga and Zuko',
          'Away and iN My FeeLinGS',
          'eMoTIONs and sIgNaLs',
          'Italy and Livin\' Soul',
        ],
        correct: 1,
        explanation: 'Away and iN My FeeLinGS are the standout tracks from ALL I FELT (2023).',
      },
      {
        category: 'Influences',
        text: 'Which of these artists is NOT listed among TAR1Q\'s influences?',
        options: ['Sade', 'Burna Boy', 'J.Cole', 'Wizkid'],
        correct: 1,
        explanation: 'TAR1Q\'s stated influences include Sade, KWAM1, Chris Brown, Wizkid, J.Cole and Davido.',
      },
      {
        category: 'Collabs',
        text: 'TAR1Q has collaborated with NATIVE Sound System. What type of organisation is NATIVE?',
        options: ['A record label', 'A media and culture platform', 'A music studio', 'A PR agency'],
        correct: 1,
        explanation: 'NATIVE Sound System is a Nigerian media and culture platform that promotes Afropop.',
      },
      {
        category: 'Singles',
        text: 'Which of these is a 2026 TAR1Q release?',
        options: ['Pretty Like', 'Free', 'Sesi', 'Jigga Remix Pack'],
        correct: 2,
        explanation: 'Sesi, Salam and Road were all released in 2026.',
      },
      {
        category: 'Music',
        text: 'Bus Stop got a remix. Who featured on it?',
        options: ['Khaid', 'Blaqbonez', 'Young Jonn', 'Seun Kuti'],
        correct: 2,
        explanation: 'The Bus Stop Remix features Young Jonn.',
      },
      {
        category: 'Biography',
        text: 'How did TAR1Q start his music career?',
        options: ['As an R&B singer', 'As a trapper', 'As a producer', 'As a backup vocalist'],
        correct: 1,
        explanation: 'TAR1Q initially started out as a trapper before evolving into his current Afro-rhythm sound.',
      },
      {
        category: 'Music',
        text: 'How many tracks are on ALL I FELT?',
        options: ['3', '4', '5', '6'],
        correct: 1,
        explanation: 'ALL I FELT has 4 tracks.',
      },
    ],
  },

  ultimate: {
    label: 'Ultimate TAR1Q Fan',
    icon: '🏆',
    questions: [
      {
        category: 'Expert Level',
        text: 'What is the correct pronunciation of TAR1Q?',
        options: ['TAR-ick', 'TAH-reek', 'Tah-REEK', 'TAR-iq'],
        correct: 1,
        explanation: 'The correct pronunciation is TAH-reek.',
      },
      {
        category: 'Expert Level',
        text: 'TAR1Q\'s velvety voice blends Afrobeats, Pop, Hip-Hop and R&B. What does he call this style?',
        options: ['Afro-soul', 'Afro-rhythm', 'Afro-R&B', 'Afro-fusion'],
        correct: 1,
        explanation: 'TAR1Q describes his sound as "Afro-rhythm" — a blend of multiple genres anchored in feeling.',
      },
      {
        category: 'Expert Level',
        text: 'Which two platforms does TAR1Q have a notable presence on for streaming outside Spotify?',
        options: [
          'Boomplay and Tidal',
          'Audiomack and SoundCloud',
          'Deezer and Amazon Music',
          'YouTube Music and Napster',
        ],
        correct: 1,
        explanation: 'TAR1Q has active profiles on both Audiomack and SoundCloud.',
      },
      {
        category: 'Expert Level',
        text: 'Which standalone single did TAR1Q release in 2023 outside of any EP?',
        options: ['Sesi', 'Road', 'Pretty Like', 'Free'],
        correct: 2,
        explanation: 'Pretty Like was TAR1Q\'s 2023 standalone single.',
      },
      {
        category: 'Expert Level',
        text: 'TAR1Q\'s tagline is "Feel everything." Which emotion does Zuko most represent?',
        options: ['Joy', 'Rage', 'Grief and longing', 'Romantic love'],
        correct: 2,
        explanation: 'Zuko is described as a major emotional standout — fans consistently point to grief and longing as its core.',
      },
      {
        category: 'Expert Level',
        text: 'Son of the Moon was released in which year?',
        options: ['2021', '2022', '2023', '2024'],
        correct: 1,
        explanation: 'Son of the Moon, TAR1Q\'s debut EP, was released in 2022.',
      },
      {
        category: 'Expert Level',
        text: 'Which Okada Airlines track has a sun-soaked, escapist feel?',
        options: ['Zuko', 'Jigga', 'Italy', 'Livin\' Soul'],
        correct: 2,
        explanation: 'Italy is described as sun-soaked and escapist — one of the lighter, more carefree tracks on the project.',
      },
      {
        category: 'Expert Level',
        text: 'TAR1Q\'s social media handle across Instagram, X and TikTok is the same. What is it?',
        options: ['@tar1q', '@tariqofficial', '@tariqforkeeps', '@tar1qmusic'],
        correct: 2,
        explanation: 'TAR1Q uses @tariqforkeeps across Instagram, X (Twitter) and TikTok.',
      },
      {
        category: 'Expert Level',
        text: 'Free + Why was released as a joint project. What year was it released?',
        options: ['2023', '2024', '2025', '2026'],
        correct: 2,
        explanation: 'Free + Why was released in 2025.',
      },
      {
        category: 'Expert Level',
        text: 'Which two EPs were released before Okada Airlines, in the correct chronological order?',
        options: [
          'ALL I FELT (2022), Son of the Moon (2023)',
          'Son of the Moon (2022), ALL I FELT (2023)',
          'ALL I FELT (2021), Son of the Moon (2022)',
          'Son of the Moon (2023), ALL I FELT (2024)',
        ],
        correct: 1,
        explanation: 'Son of the Moon came first in 2022, followed by ALL I FELT in 2023, then Okada Airlines in 2024.',
      },
    ],
  },
};

// Achievement thresholds
const ACHIEVEMENTS = {
  beginner: [
    { min: 9,  badge: '⭐⭐⭐', title: 'Rising Star',       sub: 'You know your TAR1Q basics!' },
    { min: 6,  badge: '⭐⭐',   title: 'Fan in Progress',   sub: 'Good start. Keep listening.' },
    { min: 0,  badge: '⭐',    title: 'Just Getting Started', sub: 'Dive into the catalog and try again.' },
  ],
  'true-fan': [
    { min: 9,  badge: '🔥🔥🔥', title: 'True TAR1Q Fan',   sub: 'You really know this man\'s music.' },
    { min: 6,  badge: '🔥🔥',   title: 'Solid Fan',        sub: 'You know more than most.' },
    { min: 0,  badge: '🔥',    title: 'Fan in Training',   sub: 'You need more playtime on Spotify.' },
  ],
  ultimate: [
    { min: 9,  badge: '👑👑👑', title: 'Ultimate TAR1Q Fan', sub: 'You are genuinely on another level.' },
    { min: 7,  badge: '👑👑',   title: 'TAR1Q Scholar',    sub: 'Impressive. Very few score this high.' },
    { min: 5,  badge: '👑',    title: 'Dedicated Fan',     sub: 'You know the deep cuts. Almost there.' },
    { min: 0,  badge: '📚',    title: 'Study Mode',        sub: 'Go back and really listen to the projects.' },
  ],
};

// ── STATE ─────────────────────────────────────────────────────
let activeQuizId    = null;
let currentQ        = 0;
let userAnswers     = [];
let answered        = false;

// ── SCREEN HELPERS ────────────────────────────────────────────
function showScreen(id) {
  document.querySelectorAll('.quiz-screen').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  window.scrollTo(0, 0);
}

// ── START QUIZ ────────────────────────────────────────────────
document.querySelectorAll('.start-quiz-btn').forEach(btn => {
  btn.addEventListener('click', () => startQuiz(btn.dataset.quiz));
});

function startQuiz(quizId) {
  activeQuizId = quizId;
  currentQ     = 0;
  userAnswers  = [];
  answered     = false;

  document.getElementById('active-quiz-level-label').textContent = QUIZZES[quizId].label;
  showScreen('screen-active-quiz');
  renderActiveQuestion();
}

// ── RENDER QUESTION ───────────────────────────────────────────
function renderActiveQuestion() {
  const quiz    = QUIZZES[activeQuizId];
  const q       = quiz.questions[currentQ];
  const total   = quiz.questions.length;
  const pct     = Math.round((currentQ / total) * 100);
  const letters = ['A', 'B', 'C', 'D'];

  answered = false;

  document.getElementById('q-counter-active').textContent = `Question ${currentQ + 1} of ${total}`;
  document.getElementById('q-pct-active').textContent     = `${pct}%`;
  document.getElementById('q-fill-active').style.width    = `${pct}%`;
  document.getElementById('aq-category').textContent      = q.category;
  document.getElementById('aq-text').textContent          = q.text;

  const feedback = document.getElementById('answer-feedback');
  feedback.className    = 'answer-feedback';
  feedback.textContent  = '';

  const nextBtn = document.getElementById('btn-next-q');
  nextBtn.disabled    = true;
  nextBtn.textContent = currentQ < total - 1 ? 'Next →' : 'See Results';

  const grid = document.getElementById('aq-options');
  grid.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt}`;
    btn.addEventListener('click', () => selectAnswer(i));
    grid.appendChild(btn);
  });

  // Reanimate question
  const qEl = document.getElementById('aq-text');
  qEl.style.animation = 'none';
  qEl.offsetHeight;
  qEl.style.animation = '';
}

function selectAnswer(index) {
  if (answered) return;
  answered = true;

  const quiz      = QUIZZES[activeQuizId];
  const q         = quiz.questions[currentQ];
  const isCorrect = index === q.correct;

  userAnswers[currentQ] = index;

  const btns     = document.querySelectorAll('#aq-options .option-btn');
  const feedback = document.getElementById('answer-feedback');

  btns.forEach((btn, i) => {
    btn.disabled = true;
    if (i === q.correct) btn.classList.add('correct');
    if (i === index && !isCorrect) btn.classList.add('incorrect');
  });

  feedback.textContent = isCorrect
    ? `✓ Correct! ${q.explanation}`
    : `✗ Not quite. ${q.explanation}`;
  feedback.className = `answer-feedback show ${isCorrect ? 'correct-fb' : 'incorrect-fb'}`;

  document.getElementById('btn-next-q').disabled = false;
}

document.getElementById('btn-next-q').addEventListener('click', () => {
  const quiz = QUIZZES[activeQuizId];
  if (currentQ < quiz.questions.length - 1) {
    currentQ++;
    renderActiveQuestion();
  } else {
    showQuizResult();
  }
});

document.getElementById('btn-quit-quiz').addEventListener('click', () => {
  showScreen('screen-hub');
});

// ── RESULTS ───────────────────────────────────────────────────
function showQuizResult() {
  const quiz      = QUIZZES[activeQuizId];
  const total     = quiz.questions.length;
  const score     = userAnswers.reduce((acc, ans, i) => acc + (ans === quiz.questions[i].correct ? 1 : 0), 0);
  const pct       = Math.round((score / total) * 100);

  // Achievement
  const levels   = ACHIEVEMENTS[activeQuizId];
  const achieved = levels.find(l => score >= l.min);

  document.getElementById('result-badge-big').textContent    = achieved.badge;
  document.getElementById('qr-title').textContent            = achieved.title;
  document.getElementById('qr-desc').textContent             = achieved.sub;
  document.getElementById('achievement-icon').textContent    = quiz.icon;
  document.getElementById('achievement-title').textContent   = `${quiz.label} — ${pct}%`;
  document.getElementById('achievement-sub').textContent     = `${score} out of ${total} correct`;

  // Animate score circle
  const circumference = 326.7;
  const offset        = circumference - (pct / 100) * circumference;
  setTimeout(() => {
    document.getElementById('score-ring-fill').style.strokeDashoffset = offset;
    document.getElementById('score-ring-fill').style.transition = 'stroke-dashoffset 1s ease-out';
  }, 300);

  // Animate number
  let count = 0;
  const numEl = document.getElementById('score-num');
  const pctEl = document.getElementById('score-pct-display');
  const interval = setInterval(() => {
    count++;
    numEl.textContent = Math.min(count, score);
    pctEl.textContent = `${Math.round((Math.min(count, score) / total) * 100)}%`;
    if (count >= score) clearInterval(interval);
  }, 80);

  // Review answers
  const list = document.getElementById('answers-list');
  list.innerHTML = quiz.questions.map((q, i) => {
    const userAns   = userAnswers[i];
    const correct   = userAns === q.correct;
    return `
      <div class="review-item">
        <div class="review-q">${i + 1}. ${q.text}</div>
        <div class="review-answer ${correct ? 'correct-ans' : 'wrong-ans'}">
          <span class="review-icon">${correct ? '✓' : '✗'}</span>
          ${userAns !== undefined ? q.options[userAns] : 'Not answered'}
        </div>
        ${!correct ? `<div class="review-correct-ans">Correct: ${q.options[q.correct]}</div>` : ''}
      </div>
    `;
  }).join('');

  showScreen('screen-quiz-result');
}

// ── SHARE ─────────────────────────────────────────────────────
document.getElementById('btn-share-score').addEventListener('click', () => {
  const title = document.getElementById('qr-title').textContent;
  const pct   = document.getElementById('score-pct-display').textContent;
  const level = QUIZZES[activeQuizId].label;
  const text  = `I scored ${pct} on the TAR1Q ${level} Quiz and earned "${title}"! Can you beat me? 🎵\n\nTry it → tariq.com/quizzes`;

  if (navigator.share) {
    navigator.share({ title: 'My TAR1Q Quiz Score', text }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('btn-share-score');
      const original = btn.innerHTML;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.innerHTML = original; }, 2000);
    });
  }
});

document.getElementById('btn-try-another').addEventListener('click', () => showScreen('screen-hub'));
document.getElementById('btn-retake-quiz').addEventListener('click', () => startQuiz(activeQuizId));