const themeToggle = document.getElementById('themeToggle');
const searchInput = document.getElementById('projectSearch');
const projectCards = document.querySelectorAll('.project-card');
const tagPills = document.querySelectorAll('.tag-pill');
const copyEmailBtn = document.getElementById('copyEmailBtn');
const copyFeedback = document.getElementById('copyFeedback');
const liveClock = document.getElementById('liveClock');

let activeLang = 'all';

function applyProjectFilters() {
  const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

  projectCards.forEach((card) => {
    const text = (card.dataset.title || card.textContent || '').toLowerCase();
    const matchesSearch = query.length === 0 || text.includes(query);
    const matchesLang = activeLang === 'all' || card.dataset.lang === activeLang;
    card.classList.toggle('is-hidden', !(matchesSearch && matchesLang));
  });
}

if (themeToggle) {
  themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
  });
}

if (searchInput) {
  searchInput.addEventListener('input', applyProjectFilters);
}

if (tagPills.length) {
  tagPills.forEach((pill) => {
    pill.addEventListener('click', () => {
      activeLang = pill.dataset.lang || 'all';
      tagPills.forEach((btn) => btn.classList.toggle('active', btn === pill));
      applyProjectFilters();
    });
  });
}

if (copyEmailBtn && copyFeedback) {
  copyEmailBtn.addEventListener('click', async () => {
    const email = 'dnicolisantos19@gmail.com';
    try {
      await navigator.clipboard.writeText(email);
      copyFeedback.textContent = `Copiado: ${email}`;
    } catch {
      copyFeedback.textContent = email;
    }
  });
}

function updateClock() {
  if (!liveClock) return;
  const now = new Date();
  liveClock.textContent = now.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}

updateClock();
setInterval(updateClock, 15000);

/* --- Player Lo-Fi Sem Direitos Autorais (Web Audio API) --- */
const playlistWidget = document.getElementById('playlistWidget');
const playlistMinBtn = document.getElementById('playlistMinBtn');
const cdDisc = document.getElementById('cdDisc');
const trackCover = document.getElementById('trackCover');
const trackTitle = document.getElementById('trackTitle');
const trackArtist = document.getElementById('trackArtist');
const currentTimeLabel = document.getElementById('currentTimeLabel');
const durationLabel = document.getElementById('durationLabel');
const progressTrack = document.getElementById('progressTrack');
const progressFill = document.getElementById('progressFill');
const playPauseBtn = document.getElementById('playPauseBtn');
const prevTrackBtn = document.getElementById('prevTrackBtn');
const nextTrackBtn = document.getElementById('nextTrackBtn');

const lofiTracks = [
  {
    title: 'Meia-Noite Lilás',
    artist: 'Nicoli Lo-Fi',
    cover: 'assets/hero-cat.jpg',
    bpm: 72,
    duration: 144,
    chords: [
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
    ],
  },
  {
    title: 'Ronrom na Chuva',
    artist: 'Miau Beats',
    cover: 'assets/project-featured.jpg',
    bpm: 68,
    duration: 160,
    chords: [
      [220.0, 261.63, 329.63, 392.0], // Am7
      [174.61, 220.0, 261.63, 329.63], // Fmaj7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
      [196.0, 246.94, 293.66, 329.63], // G6
    ],
  },
  {
    title: 'Café & Código',
    artist: 'Studio Gato',
    cover: 'assets/project-thumb.jpg',
    bpm: 76,
    duration: 136,
    chords: [
      [146.83, 185.0, 220.0, 277.18], // Dmaj7
      [123.47, 146.83, 185.0, 220.0], // Bm7
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [110.0, 138.59, 164.81, 207.65], // A6
    ],
  },
  {
    title: 'Lua de Lavanda',
    artist: 'Neko Chill',
    cover: 'assets/hero-cat.jpg',
    bpm: 70,
    duration: 150,
    chords: [
      [155.56, 196.0, 233.08, 293.66], // Ebmaj7
      [130.81, 155.56, 196.0, 233.08], // Cm7
      [174.61, 207.65, 261.63, 311.13], // Fm7
      [116.54, 146.83, 174.61, 207.65], // Bb7
    ],
  },
  {
    title: 'Brisa do Litoral',
    artist: 'Caraguá Lo-Fi',
    cover: 'assets/project-featured.jpg',
    bpm: 74,
    duration: 142,
    chords: [
      [164.81, 207.65, 246.94, 311.13], // Emaj7
      [138.59, 164.81, 207.65, 246.94], // C#m7
      [220.0, 277.18, 329.63, 415.3], // Amaj7
      [123.47, 155.56, 185.0, 220.0], // B7
    ],
  },
  {
    title: 'Gato na Janela',
    artist: 'Purr Tapes',
    cover: 'assets/project-thumb.jpg',
    bpm: 66,
    duration: 164,
    chords: [
      [196.0, 246.94, 293.66, 369.99], // Gmaj7
      [164.81, 196.0, 246.94, 293.66], // Em7
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
      [146.83, 185.0, 220.0, 261.63], // D7
    ],
  },
  {
    title: 'Estrela Cadente',
    artist: 'Dreamy Vinyl',
    cover: 'assets/hero-cat.jpg',
    bpm: 75,
    duration: 148,
    chords: [
      [130.81, 164.81, 196.0, 246.94], // Cmaj7
      [220.0, 261.63, 329.63, 392.0], // Am7
      [146.83, 174.61, 220.0, 261.63], // Dm7
      [196.0, 246.94, 293.66, 349.23], // G7
    ],
  },
];

let currentTrackIdx = 0;
let isPlaying = false;
let elapsedSec = 0;
let audioCtx = null;
let masterGain = null;
let stepTimer = null;
let progressTimer = null;
let stepCount = 0;

function formatTime(sec) {
  const m = String(Math.floor(sec / 60)).padStart(2, '0');
  const s = String(Math.floor(sec % 60)).padStart(2, '0');
  return `${m}:${s}`;
}

function renderTrackUI() {
  const track = lofiTracks[currentTrackIdx];
  if (trackTitle) trackTitle.textContent = track.title;
  if (trackArtist) trackArtist.textContent = track.artist;
  if (trackCover) trackCover.src = track.cover;
  if (durationLabel) durationLabel.textContent = formatTime(track.duration);
  if (currentTimeLabel) currentTimeLabel.textContent = formatTime(elapsedSec);
  if (progressFill) {
    progressFill.style.width = `${Math.min(100, (elapsedSec / track.duration) * 100)}%`;
  }
}

function ensureAudio() {
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    audioCtx = new AudioContextClass();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.28;
    masterGain.connect(audioCtx.destination);
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
}

function playLofiChord(freqs, durationSec) {
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  const filter = audioCtx.createBiquadFilter();
  filter.type = 'lowpass';
  filter.frequency.setValueAtTime(1100, now);
  filter.connect(masterGain);

  freqs.forEach((freq, idx) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = idx % 2 === 0 ? 'triangle' : 'sine';
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.08 + idx * 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

    osc.connect(gain);
    gain.connect(filter);
    osc.start(now);
    osc.stop(now + durationSec + 0.05);
  });
}

function playSoftDrum(type) {
  if (!audioCtx || !masterGain) return;
  const now = audioCtx.currentTime;
  if (type === 'kick') {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(110, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.14);
    gain.gain.setValueAtTime(0.28, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.18);
    osc.connect(gain);
    gain.connect(masterGain);
    osc.start(now);
    osc.stop(now + 0.2);
  } else if (type === 'hat') {
    const bufferSize = audioCtx.sampleRate * 0.04;
    const buffer = audioCtx.createBuffer(1, bufferSize, audioCtx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i += 1) {
      data[i] = (Math.random() * 2 - 1) * 0.4;
    }
    const noise = audioCtx.createBufferSource();
    noise.buffer = buffer;
    const hp = audioCtx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 5000;
    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.06, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.04);
    noise.connect(hp);
    hp.connect(gain);
    gain.connect(masterGain);
    noise.start(now);
  }
}

function startLofiLoop() {
  stopLofiLoop();
  ensureAudio();
  const track = lofiTracks[currentTrackIdx];
  const eighthMs = (60 / track.bpm / 2) * 1000;

  const tickStep = () => {
    const barStep = stepCount % 8;
    const chordIdx = Math.floor(stepCount / 8) % track.chords.length;
    if (barStep === 0) {
      playLofiChord(track.chords[chordIdx], (eighthMs * 7.5) / 1000);
    }
    if (barStep === 0 || barStep === 3 || barStep === 4) {
      playSoftDrum('kick');
    }
    if (barStep % 2 === 1) {
      playSoftDrum('hat');
    }
    stepCount += 1;
  };

  tickStep();
  stepTimer = setInterval(tickStep, eighthMs);
  progressTimer = setInterval(() => {
    elapsedSec += 1;
    if (elapsedSec >= track.duration) {
      switchTrack(1);
      return;
    }
    renderTrackUI();
  }, 1000);
}

function stopLofiLoop() {
  if (stepTimer) clearInterval(stepTimer);
  if (progressTimer) clearInterval(progressTimer);
  stepTimer = null;
  progressTimer = null;
}

function setPlayingState(playing) {
  isPlaying = playing;
  if (playPauseBtn) playPauseBtn.textContent = isPlaying ? '⏸' : '▶';
  if (cdDisc) cdDisc.classList.toggle('is-spinning', isPlaying);
  if (isPlaying) {
    startLofiLoop();
  } else {
    stopLofiLoop();
  }
}

function switchTrack(delta) {
  currentTrackIdx = (currentTrackIdx + delta + lofiTracks.length) % lofiTracks.length;
  elapsedSec = 0;
  stepCount = 0;
  renderTrackUI();
  if (isPlaying) {
    startLofiLoop();
  }
}

if (playPauseBtn) {
  playPauseBtn.addEventListener('click', () => setPlayingState(!isPlaying));
}

if (prevTrackBtn) {
  prevTrackBtn.addEventListener('click', () => switchTrack(-1));
}

if (nextTrackBtn) {
  nextTrackBtn.addEventListener('click', () => switchTrack(1));
}

if (progressTrack) {
  progressTrack.addEventListener('click', (event) => {
    const rect = progressTrack.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    elapsedSec = Math.floor(ratio * lofiTracks[currentTrackIdx].duration);
    renderTrackUI();
  });
}

if (playlistMinBtn && playlistWidget) {
  playlistMinBtn.addEventListener('click', () => {
    playlistWidget.classList.toggle('is-minimized');
  });
}

renderTrackUI();
