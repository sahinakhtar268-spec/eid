const confetti = document.getElementById('confetti');
const celebrateBtn = document.getElementById('celebrateBtn');
const timeNote = document.getElementById('timeNote');

// ===== Confetti =====
function rand(min, max){
  return Math.random() * (max - min) + min;
}

function launchConfetti(count){
  const colors = ['#ffd36e', '#6fe7ff', '#ff74c6', '#ffffff', '#a7ff83', '#bba7ff'];
  const w = window.innerWidth;
  void w; // keep for potential future use

  for(let i=0;i<count;i++){
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';

    const x = rand(5, 95);
    const drift = rand(-30, 30);
    const dur = rand(900, 1500);

    piece.style.left = x + '%';
    piece.style.top = '-10px';
    piece.style.background = colors[Math.floor(rand(0, colors.length))];

    piece.style.setProperty('--x', '0px');
    piece.style.setProperty('--drift', drift + 'px');
    piece.style.setProperty('--dur', dur + 'ms');

    piece.style.width = rand(7, 12) + 'px';
    piece.style.height = rand(10, 18) + 'px';

    confetti.appendChild(piece);
    piece.addEventListener('animationend', () => piece.remove());
  }
}

celebrateBtn?.addEventListener('click', () => {
  launchConfetti(95);
  celebrateBtn.textContent = 'Celebrating… ✨';
  setTimeout(() => (celebrateBtn.textContent = 'Celebrate ✨'), 900);
});

function formatTime(d){
  return d.toLocaleTimeString([], {hour:'2-digit', minute:'2-digit'});
}

if (timeNote){
  timeNote.textContent = `Eid wishes • ${formatTime(new Date())}`;
}

// ===== Guestbook (local “fullstack-like” storage) =====
const STORAGE_KEY = 'eid_guestbook_v1';

const form = document.getElementById('guestForm');
const nameInput = document.getElementById('guestName');
const msgInput = document.getElementById('guestMessage');
const list = document.getElementById('guestList');

function escapeHtml(str){
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '<')
    .replaceAll('>', '>')
    .replaceAll('"', '"')
    .replaceAll("'", '&#039;');
}

function loadNotes(){
  try{
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  }catch{
    return [];
  }
}

function saveNotes(notes){
  localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
}

function render(){
  if(!list) return;
  const notes = loadNotes().slice().reverse();

  list.innerHTML = '';
  if(notes.length === 0){
    const empty = document.createElement('div');
    empty.className = 'note';
    empty.innerHTML = `
      <div class="noteTop">
        <div class="noteName">Be the first ✨</div>
        <div class="noteTime">—</div>
      </div>
      <div class="noteMsg">Write an Eid Mubarek wish for Sania below.</div>
    `;
    list.appendChild(empty);
    return;
  }

  for(const n of notes){
    const el = document.createElement('div');
    el.className = 'note';

    el.innerHTML = `
      <div class="noteTop">
        <div class="noteName">${escapeHtml(n.name || 'Anonymous')}</div>
        <div class="noteTime">${escapeHtml(new Date(n.ts).toLocaleString())}</div>
      </div>
      <div class="noteMsg">${escapeHtml(n.message || '')}</div>
    `;
    list.appendChild(el);
  }
}

form?.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = nameInput.value.trim() || 'Anonymous';
  const message = msgInput.value.trim();

  if(message.length < 2) return;

  const notes = loadNotes();
  notes.push({ name, message, ts: Date.now() });
  saveNotes(notes);

  msgInput.value = '';
  nameInput.value = '';

  render();
  launchConfetti(35);
});



render();


