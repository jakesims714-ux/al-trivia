const _p = new URLSearchParams(location.search);
const MODE = _p.has('host') ? 'host' : _p.has('display') ? 'display' : 'standalone';

let scores = { team1: 0, team2: 0 };
let activeClue = null;
let _ch = null;
let _timerInterval = null;

if (MODE !== 'standalone') {
  _ch = new BroadcastChannel('al-trivia');
  _ch.onmessage = handleBroadcast;
}

function send(msg) { if (_ch) _ch.postMessage(msg); }

function handleBroadcast(e) {
  const m = e.data;
  if (m.type === 'open')   { _openOverlay(m.catIdx, m.row); startThinking(); }
  if (m.type === 'reveal') { _showAnswer(); stopThinking(); }
  if (m.type === 'close')  {
    if (m.sound === 'ding')   playDing();
    if (m.sound === 'buzzer') playBuzzer();
    if (m.scores) { scores = m.scores; updateScores(); }
    closeClue();
  }
}

function renderBoard() {
  const board = document.getElementById('board');
  board.innerHTML = '';
  CATEGORIES.forEach(cat => {
    const c = document.createElement('div');
    c.className = 'cat';
    c.textContent = cat.name;
    board.appendChild(c);
  });
  for (let row = 0; row < 5; row++) {
    CATEGORIES.forEach((cat, colIdx) => {
      const clue = cat.clues[row];
      const tile = document.createElement('div');
      tile.className = 'tile';
      tile.textContent = '$' + clue.value;
      tile.dataset.cat = colIdx;
      tile.dataset.row = row;
      if (clue.used) { tile.classList.add('used'); tile.textContent = ''; }
      if (MODE !== 'display') {
        tile.addEventListener('click', () => openClue(colIdx, row));
      }
      board.appendChild(tile);
    });
  }
}

function openClue(catIdx, row) {
  const clue = CATEGORIES[catIdx].clues[row];
  if (clue.used) return;
  _openOverlay(catIdx, row);
  if (MODE !== 'display') startThinking();
  if (MODE === 'host') send({ type: 'open', catIdx, row });
}

function startTimer() {
  stopTimer();
  let secs = 30;
  const el = document.getElementById('timer');
  el.textContent = secs;
  el.className = '';
  _timerInterval = setInterval(() => {
    secs--;
    el.textContent = secs;
    if (secs <= 5) el.classList.add('urgent');
    if (secs <= 0) {
      stopTimer();
      playBuzzer();
    }
  }, 1000);
}

function stopTimer() {
  clearInterval(_timerInterval);
  _timerInterval = null;
}

function _openOverlay(catIdx, row) {
  const clue = CATEGORIES[catIdx].clues[row];
  const tileEl = document.querySelector(`.tile[data-cat="${catIdx}"][data-row="${row}"]`);
  activeClue = { catIdx, row, tileEl, clue };

  const pts = clue.dailyDouble ? clue.value * 2 : clue.value;
  document.getElementById('ddBanner').style.display = clue.dailyDouble ? 'block' : 'none';
  document.getElementById('overlayCat').textContent =
    CATEGORIES[catIdx].name + ' — $' + clue.value + (clue.dailyDouble ? ' (DAILY DOUBLE)' : '');
  document.getElementById('overlayClue').textContent = clue.clue;
  document.getElementById('overlayAnswer').textContent = clue.answer;
  document.getElementById('overlayAnswer').classList.remove('show');
  document.getElementById('awardRow').classList.remove('show');
  document.getElementById('revealBtn').style.display = MODE === 'display' ? 'none' : 'inline-block';
  document.getElementById('awardTeam1').textContent = document.getElementById('team1Name').value + ' +' + pts;
  document.getElementById('awardTeam2').textContent = document.getElementById('team2Name').value + ' +' + pts;
  document.getElementById('timer').className = '';
  document.getElementById('timer').textContent = '';
  document.getElementById('overlay').classList.add('show');
  startTimer();
}

function _showAnswer() {
  document.getElementById('overlayAnswer').classList.add('show');
  document.getElementById('revealBtn').style.display = 'none';
  if (MODE !== 'display') document.getElementById('awardRow').classList.add('show');
}

function closeClue() {
  stopTimer();
  stopThinking();
  if (activeClue) {
    activeClue.clue.used = true;
    if (activeClue.tileEl) {
      activeClue.tileEl.classList.add('used');
      activeClue.tileEl.textContent = '';
    }
  }
  document.getElementById('overlay').classList.remove('show');
  activeClue = null;
}

function updateScores() {
  document.getElementById('team1Score').textContent = scores.team1;
  document.getElementById('team2Score').textContent = scores.team2;
}

document.getElementById('revealBtn').addEventListener('click', () => {
  _showAnswer();
  stopTimer();
  stopThinking();
  if (MODE === 'host') send({ type: 'reveal' });
});

document.getElementById('awardTeam1').addEventListener('click', () => {
  const pts = activeClue.clue.dailyDouble ? activeClue.clue.value * 2 : activeClue.clue.value;
  scores.team1 += pts;
  updateScores();
  playDing();
  if (MODE === 'host') send({ type: 'close', sound: 'ding', scores });
  closeClue();
});

document.getElementById('awardTeam2').addEventListener('click', () => {
  const pts = activeClue.clue.dailyDouble ? activeClue.clue.value * 2 : activeClue.clue.value;
  scores.team2 += pts;
  updateScores();
  playDing();
  if (MODE === 'host') send({ type: 'close', sound: 'ding', scores });
  closeClue();
});

document.getElementById('awardNone').addEventListener('click', () => {
  playBuzzer();
  if (MODE === 'host') send({ type: 'close', sound: 'buzzer' });
  closeClue();
});

// Mode indicator
if (MODE !== 'standalone') {
  const el = document.createElement('div');
  el.id = 'modeIndicator';
  el.textContent = MODE === 'host' ? '🎙 HOST MODE' : '📺 DISPLAY MODE';
  document.body.appendChild(el);
}

// Setup screen
document.getElementById('startBtn').addEventListener('click', () => {
  const n1 = document.getElementById('setupTeam1').value.trim();
  const n2 = document.getElementById('setupTeam2').value.trim();
  if (n1) document.getElementById('team1Name').value = n1.toUpperCase();
  if (n2) document.getElementById('team2Name').value = n2.toUpperCase();
  document.getElementById('setup').classList.add('hidden');
});

document.getElementById('setupTeam1').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('setupTeam2').focus();
});
document.getElementById('setupTeam2').addEventListener('keydown', e => {
  if (e.key === 'Enter') document.getElementById('startBtn').click();
});

renderBoard();
updateScores();
