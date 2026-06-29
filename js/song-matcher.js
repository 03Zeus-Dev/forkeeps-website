/* ============================================================
   TAR1Q — SONG MATCHER JAVASCRIPT (song-matcher.js)
   ============================================================ */

// ── SONG DATA ─────────────────────────────────────────────────
const SONGS = [
  {
    id: 'jigga',
    title: 'Jigga',
    subtitle: 'feat. Khaid · Okada Airlines',
    artwork: 'images/album-okada.jpg',
    artLabel: 'Okada Airlines',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: "You move with energy that fills the room. Confident, magnetic and unapologetically yourself — you draw people in without even trying. Life is a vibe and you're always setting the frequency.",
    traits: ['Magnetic', 'Confident', 'Social', 'High Energy'],
    tags: ['energetic', 'social', 'afrobeats', 'confident', 'celebratory'],
  },
  {
    id: 'away',
    title: 'Away',
    subtitle: 'ALL I FELT · 2023',
    artwork: 'images/album-allfelt.jpg',
    artLabel: 'ALL I FELT',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: "You feel deeply and aren't afraid of it. There's a part of you always searching for something beyond the horizon — freedom, peace, or a love that doesn't ask you to shrink. You carry your emotions like a second skin.",
    traits: ['Emotional', 'Dreamy', 'Free-spirited', 'Deep'],
    tags: ['emotional', 'dreamy', 'introspective', 'longing', 'rnb'],
  },
  {
    id: 'zuko',
    title: 'Zuko',
    subtitle: 'Okada Airlines · 2024',
    artwork: 'images/album-okada.jpg',
    artLabel: 'Okada Airlines',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'You sit with your feelings before you express them. Thoughtful, complex, and quietly intense — you\'re the one people open up to at 2am. Your emotional intelligence is your greatest strength.',
    traits: ['Thoughtful', 'Intense', 'Empathetic', 'Complex'],
    tags: ['emotional', 'introspective', 'intense', 'sensitive', 'deep'],
  },
  {
    id: 'emotions',
    title: 'eMoTIONs',
    subtitle: 'Son of the Moon · 2022',
    artwork: 'images/album-sotm.jpg',
    artLabel: 'Son of the Moon',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'You\'re ruled by feeling. Your highs are euphoric, your lows are cinematic, and you wouldn\'t have it any other way. Music isn\'t just entertainment for you — it\'s oxygen. Your empathy is off the charts.',
    traits: ['Sensitive', 'Expressive', 'Passionate', 'Artistic'],
    tags: ['emotional', 'passionate', 'expressive', 'artistic', 'sensitive'],
  },
  {
    id: 'be-mine',
    title: 'bE mInE',
    subtitle: 'feat. Blaqbonez & Ria Sean',
    artwork: 'images/album-sotm.jpg',
    artLabel: 'Son of the Moon',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'Love is your language. You give everything in relationships and expect the same in return. Romantic, loyal and unapologetically soft — you know what you want and you\'re not afraid to ask for it.',
    traits: ['Romantic', 'Loyal', 'Expressive', 'Loving'],
    tags: ['romantic', 'love', 'loyal', 'relationship', 'soft'],
  },
  {
    id: 'signals',
    title: 'sIgNaLs',
    subtitle: 'Son of the Moon · 2022',
    artwork: 'images/album-sotm.jpg',
    artLabel: 'Son of the Moon',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'You read between the lines. Observant, intuitive, and always a step ahead — you pick up on things others miss. You communicate in layers and appreciate when someone understands your energy without explanation.',
    traits: ['Intuitive', 'Observant', 'Mysterious', 'Sharp'],
    tags: ['intuitive', 'observant', 'mysterious', 'introspective', 'smart'],
  },
  {
    id: 'italy',
    title: 'Italy',
    subtitle: 'Okada Airlines · 2024',
    artwork: 'images/album-okada.jpg',
    artLabel: 'Okada Airlines',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'You live for the good life — not out of vanity, but because you genuinely believe life is meant to be savoured. Travel, good food, great music, meaningful people. You chase experiences, not things.',
    traits: ['Adventurous', 'Taste-maker', 'Carefree', 'Vibrant'],
    tags: ['adventurous', 'carefree', 'energetic', 'social', 'celebratory'],
  },
  {
    id: 'in-my-feelings',
    title: 'iN My FeeLinGS',
    subtitle: 'ALL I FELT · 2023',
    artwork: 'images/album-allfelt.jpg',
    artLabel: 'ALL I FELT',
    spotifyUrl: 'https://open.spotify.com/artist/33KPqwPnEKJY6Tm9WfJQKq',
    personality: 'You\'re always processing. Thoughtful and self-aware, you turn your experiences into art — even if that art is just how you carry yourself. You feel things fully and you\'re proud of it.',
    traits: ['Self-aware', 'Reflective', 'Creative', 'Soulful'],
    tags: ['introspective', 'emotional', 'creative', 'self-aware', 'rnb'],
  },
];

// ── QUESTIONS ─────────────────────────────────────────────────
const QUESTIONS = [
  {
    category: 'Personality',
    text: 'How do people describe you when you first walk into a room?',
    options: [
      { text: 'They notice me — I bring energy',         tags: ['energetic', 'confident', 'social'] },
      { text: 'Quiet but interesting',                    tags: ['mysterious', 'introspective', 'observant'] },
      { text: 'Warm — I make people feel comfortable',   tags: ['romantic', 'loyal', 'soft'] },
      { text: 'Focused. They know I have a plan',        tags: ['smart', 'self-aware', 'confident'] },
    ],
  },
  {
    category: 'Emotions',
    text: 'How do you deal with big feelings?',
    options: [
      { text: 'I feel them fully — no filter',           tags: ['emotional', 'expressive', 'passionate'] },
      { text: 'I sit with them quietly first',           tags: ['introspective', 'deep', 'sensitive'] },
      { text: 'I channel them into something creative',  tags: ['artistic', 'creative', 'self-aware'] },
      { text: 'I move — dance, walk, music on loud',     tags: ['energetic', 'carefree', 'celebratory'] },
    ],
  },
  {
    category: 'Relationships',
    text: 'What do you value most in love?',
    options: [
      { text: 'Total honesty and deep connection',       tags: ['emotional', 'deep', 'loyal'] },
      { text: 'Someone who just gets my energy',         tags: ['intuitive', 'mysterious', 'self-aware'] },
      { text: 'Adventure and growing together',          tags: ['adventurous', 'carefree', 'social'] },
      { text: 'Loyalty. Ride or die, always',            tags: ['loyal', 'romantic', 'soft'] },
    ],
  },
  {
    category: 'Lifestyle',
    text: 'Your ideal Saturday looks like:',
    options: [
      { text: 'Out with people — good vibes, anywhere',  tags: ['social', 'energetic', 'celebratory'] },
      { text: 'Alone with music and my thoughts',        tags: ['introspective', 'sensitive', 'artistic'] },
      { text: 'Somewhere new — travel or explore',       tags: ['adventurous', 'carefree', 'dreamy'] },
      { text: 'Quality time with people I actually love',tags: ['loyal', 'romantic', 'deep'] },
    ],
  },
  {
    category: 'Music Preferences',
    text: 'The kind of song you put on repeat is:',
    options: [
      { text: 'Pure energy — makes me move',             tags: ['energetic', 'afrobeats', 'celebratory'] },
      { text: 'Emotional depth — hits differently at 2am',tags: ['emotional', 'rnb', 'deep'] },
      { text: 'Melodic, soulful, something to feel',     tags: ['soulful', 'soft', 'passionate'] },
      { text: 'Lyrics I have to listen to twice',        tags: ['introspective', 'smart', 'self-aware'] },
    ],
  },
  {
    category: 'Ambition',
    text: 'What drives you most?',
    options: [
      { text: 'Impact — I want to leave a mark',         tags: ['confident', 'passionate', 'self-aware'] },
      { text: 'Freedom — on my own terms',               tags: ['carefree', 'dreamy', 'adventurous'] },
      { text: 'Connection — the people in my life',      tags: ['loyal', 'romantic', 'social'] },
      { text: 'Growth — always becoming more',           tags: ['introspective', 'creative', 'deep'] },
    ],
  },
  {
    category: 'Personality',
    text: 'When life gets hard, you:',
    options: [
      { text: 'Push through — I don\'t stop moving',    tags: ['energetic', 'confident', 'adventurous'] },
      { text: 'Retreat and reflect until I\'m ready',   tags: ['introspective', 'sensitive', 'deep'] },
      { text: 'Lean on the people I trust',             tags: ['loyal', 'soft', 'emotional'] },
      { text: 'Channel it into something productive',   tags: ['self-aware', 'artistic', 'creative'] },
    ],
  },
  {
    category: 'Emotions',
    text: 'The feeling you chase most in life:',
    options: [
      { text: 'That rush — pure adrenaline and joy',    tags: ['energetic', 'celebratory', 'carefree'] },
      { text: 'Peace — deep, unshakeable calm',         tags: ['dreamy', 'introspective', 'sensitive'] },
      { text: 'Being truly seen by someone',            tags: ['romantic', 'emotional', 'deep'] },
      { text: 'The moment something finally clicks',    tags: ['smart', 'self-aware', 'passionate'] },
    ],
  },
  {
    category: 'Lifestyle',
    text: 'Your relationship with nostalgia:',
    options: [
      { text: 'I live in the present — forward always', tags: ['energetic', 'confident', 'carefree'] },
      { text: 'I revisit the past to understand myself', tags: ['introspective', 'self-aware', 'deep'] },
      { text: 'Nostalgia hits me hard — I feel it all',  tags: ['emotional', 'sensitive', 'longing'] },
      { text: 'I romanticise the past but push forward', tags: ['romantic', 'dreamy', 'artistic'] },
    ],
  },
  {
    category: 'Music Preferences',
    text: 'Last question: what\'s music to you?',
    options: [
      { text: 'The thing that makes everything better',  tags: ['energetic', 'social', 'celebratory'] },
      { text: 'The only way I process my feelings',      tags: ['emotional', 'passionate', 'sensitive'] },
      { text: 'A world I can disappear into',            tags: ['dreamy', 'introspective', 'artistic'] },
      { text: 'The language I speak most fluently',      tags: ['soulful', 'deep', 'self-aware'] },
    ],
  },
];

// ── STATE ─────────────────────────────────────────────────────
let currentQuestion = 0;
let answers = []; // array of chosen option index per question
let tagScores = {};

// ── DOM REFS ──────────────────────────────────────────────────
const screens = {
  intro:   document.getElementById('screen-intro'),
  quiz:    document.getElementById('screen-quiz'),
  loading: document.getElementById('screen-loading'),
  result:  document.getElementById('screen-result'),
};

function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

// ── INTRO ─────────────────────────────────────────────────────
document.getElementById('btn-start').addEventListener('click', () => {
  currentQuestion = 0;
  answers = [];
  tagScores = {};
  showScreen('quiz');
  renderQuestion();
});

// ── QUIZ ──────────────────────────────────────────────────────
function renderQuestion() {
  const q       = QUESTIONS[currentQuestion];
  const total   = QUESTIONS.length;
  const pct     = Math.round((currentQuestion / total) * 100);

  document.getElementById('question-counter').textContent = `Question ${currentQuestion + 1} of ${total}`;
  document.getElementById('progress-pct').textContent     = `${pct}%`;
  document.getElementById('progress-fill').style.width    = `${pct}%`;
  document.getElementById('q-category').textContent       = q.category;
  document.getElementById('q-text').textContent           = q.text;

  const grid    = document.getElementById('options-grid');
  const letters = ['A', 'B', 'C', 'D'];
  grid.innerHTML = '';

  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    if (answers[currentQuestion] === i) btn.classList.add('selected');
    btn.innerHTML = `<span class="option-letter">${letters[i]}</span>${opt.text}`;
    btn.addEventListener('click', () => selectOption(i));
    grid.appendChild(btn);
  });

  document.getElementById('btn-prev').disabled = currentQuestion === 0;
  document.getElementById('btn-next').disabled = answers[currentQuestion] === undefined;

  // re-animate question text
  const qText = document.getElementById('q-text');
  qText.style.animation = 'none';
  qText.offsetHeight; // reflow
  qText.style.animation = '';
}

function selectOption(index) {
  answers[currentQuestion] = index;
  document.querySelectorAll('.option-btn').forEach((btn, i) => {
    btn.classList.toggle('selected', i === index);
  });
  document.getElementById('btn-next').disabled = false;
}

document.getElementById('btn-next').addEventListener('click', () => {
  if (answers[currentQuestion] === undefined) return;
  if (currentQuestion < QUESTIONS.length - 1) {
    currentQuestion++;
    renderQuestion();
  } else {
    startLoading();
  }
});

document.getElementById('btn-prev').addEventListener('click', () => {
  if (currentQuestion > 0) {
    currentQuestion--;
    renderQuestion();
  }
});

// ── LOADING & SCORING ─────────────────────────────────────────
const LOADING_MESSAGES = [
  'Analyzing your vibe...',
  'Reading the energy...',
  'Scanning your soul...',
  'Consulting the playlist...',
  'Your song is revealing itself...',
];

function startLoading() {
  showScreen('loading');

  // Calculate scores
  tagScores = {};
  QUESTIONS.forEach((q, qi) => {
    const chosen = answers[qi];
    if (chosen === undefined) return;
    q.options[chosen].tags.forEach(tag => {
      tagScores[tag] = (tagScores[tag] || 0) + 1;
    });
  });

  // Animate loading bar and messages
  let progress  = 0;
  let msgIndex  = 0;
  const bar     = document.getElementById('loading-bar');
  const text    = document.getElementById('loading-text');
  const interval = setInterval(() => {
    progress += 2;
    bar.style.width = `${Math.min(progress, 100)}%`;

    if (progress % 20 === 0 && msgIndex < LOADING_MESSAGES.length - 1) {
      msgIndex++;
      text.style.opacity = '0';
      setTimeout(() => {
        text.textContent  = LOADING_MESSAGES[msgIndex];
        text.style.opacity = '1';
      }, 300);
    }

    if (progress >= 100) {
      clearInterval(interval);
      setTimeout(showResult, 500);
    }
  }, 30);
}

// ── RESULT ────────────────────────────────────────────────────
function scoreForSong(song) {
  let score = 0;
  song.tags.forEach(tag => {
    score += tagScores[tag] || 0;
  });
  return score;
}

function showResult() {
  // Score all songs
  const scored = SONGS.map(song => ({
    ...song,
    score: scoreForSong(song),
  })).sort((a, b) => b.score - a.score);

  const top    = scored[0];
  const others = scored.slice(1, 4);

  // Calculate match percentage (top scorer relative to max possible)
  const maxScore = Math.max(...scored.map(s => s.score));
  const matchPct = maxScore > 0 ? Math.round((top.score / maxScore) * 35) + 65 : 78;

  // Populate result
  const artImg   = document.getElementById('result-artwork-img');
  const artLabel = document.getElementById('result-artwork-label');
  artImg.src     = top.artwork;
  artImg.alt     = top.title;
  artLabel.textContent = top.artLabel;

  document.getElementById('result-song-name').textContent  = top.title;
  document.getElementById('result-personality').textContent = top.personality;
  document.getElementById('result-listen-btn').href        = top.spotifyUrl;

  // Traits
  const traitsEl = document.getElementById('result-traits');
  traitsEl.innerHTML = top.traits.map(t => `<span class="badge badge-purple">${t}</span>`).join('');

  // Animate percentage counter
  const pctEl = document.getElementById('result-pct');
  let count   = 0;
  const target = matchPct;
  const pctInterval = setInterval(() => {
    count += 2;
    pctEl.textContent = Math.min(count, target);
    if (count >= target) clearInterval(pctInterval);
  }, 20);

  // Other matches
  const othersGrid = document.getElementById('other-matches-grid');
  othersGrid.innerHTML = others.map(s => {
    const oPct = maxScore > 0 ? Math.round((s.score / maxScore) * 30) + 40 : 55;
    return `
      <div class="other-match-card">
        <div class="other-match-art">
          <img src="${s.artwork}" alt="${s.title}" onerror="this.style.display='none'" />
        </div>
        <div class="other-match-info">
          <div class="other-match-title">${s.title}</div>
          <div class="other-match-pct">${oPct}% match</div>
        </div>
      </div>
    `;
  }).join('');

  showScreen('result');
}

// ── SHARE ─────────────────────────────────────────────────────
document.getElementById('btn-share').addEventListener('click', () => {
  const songName = document.getElementById('result-song-name').textContent;
  const pct      = document.getElementById('result-pct').textContent;
  const text     = `I got "${songName}" (${pct}% match) on the TAR1Q Song Matcher! Which song are you? 🎵\n\nFind out → tariq.com/song-matcher`;

  if (navigator.share) {
    navigator.share({ title: 'My TAR1Q Song Match', text }).catch(() => {});
  } else if (navigator.clipboard) {
    navigator.clipboard.writeText(text).then(() => {
      const btn = document.getElementById('btn-share');
      const original = btn.innerHTML;
      btn.textContent = 'Copied!';
      setTimeout(() => { btn.innerHTML = original; }, 2000);
    });
  }
});

// ── RETAKE ────────────────────────────────────────────────────
document.getElementById('btn-retake').addEventListener('click', () => {
  currentQuestion = 0;
  answers         = [];
  tagScores       = {};
  document.getElementById('loading-bar').style.width = '0%';
  document.getElementById('loading-text').textContent = LOADING_MESSAGES[0];
  showScreen('intro');
});