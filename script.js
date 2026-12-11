let serving = 22;
const myNumber = 28;
let nextTicketCode = 24;

function switchScreen(screenId, btn) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  document.getElementById('screen-' + screenId).classList.add('active');

  document.querySelectorAll('.switch-btn').forEach(b => b.classList.remove('active'));
  if (btn) btn.classList.add('active');

  const navItems = document.querySelectorAll('.nav-item');
  navItems.forEach(n => n.classList.remove('active'));
  if (screenId === 'dashboard') navItems[0].classList.add('active');
  if (screenId === 'tracker') navItems[1].classList.add('active');
  if (screenId === 'walkin') navItems[2].classList.add('active');
}

function toggleApptStatus(card) {
  const pill = card.querySelector('.status-pill');
  if (pill.textContent === 'waiting') {
    pill.textContent = 'completed';
    pill.className = 'status-pill status-completed';
  } else {
    pill.textContent = 'waiting';
    pill.className = 'status-pill status-waiting';
  }
}

function toggleQueueDot(dot) {
  const statusText = dot.parentElement.querySelector('.queue-status');
  if (dot.classList.contains('dot-yellow')) {
    dot.classList.replace('dot-yellow', 'dot-green');
    statusText.textContent = 'In consultation';
  } else {
    dot.classList.replace('dot-green', 'dot-yellow');
    statusText.textContent = 'waiting';
  }
}

function refreshQueueTracker(reset) {
  if (reset) {
    serving = 22;
  } else if (serving < myNumber) {
    serving++;
  }
  const ahead = Math.max(0, myNumber - serving);
  document.getElementById('serving-number').textContent = serving;
  document.getElementById('patients-ahead').textContent = ahead;
  document.getElementById('wait-time').textContent = (ahead * 5) + ' mins';
}

function registerWalkIn(e) {
  e.preventDefault();
  const name = document.getElementById('walkin-name').value.trim();
  const dept = document.getElementById('walkin-dept').value;
  const reason = document.getElementById('walkin-reason').value.trim();
  const ticket = 'A-0' + nextTicketCode++;

  // Add new patient to Doctor Home queue
  const queueList = document.getElementById('queue-list');
  const card = document.createElement('div');
  card.className = 'queue-card';
  card.innerHTML = `
    <div>
      <div class="queue-id">${ticket}</div>
      <div class="queue-status">waiting</div>
      <button class="queue-link">View patient details</button>
    </div>
    <button class="status-dot dot-yellow" title="Toggle status"></button>
  `;
  card.querySelector('.queue-link').onclick = () =>
    openModal(`Patient ${ticket} — ${name}`, `Department: ${dept}\nReason: ${reason}\nWalk-in registration`);
  card.querySelector('.status-dot').onclick = function () { toggleQueueDot(this); };
  queueList.appendChild(card);

  document.getElementById('queue-count').textContent = queueList.children.length + ' active';

  const toast = document.getElementById('walkin-toast');
  toast.textContent = `✓ ${name} added as ${ticket}!`;
  toast.classList.add('show');
  e.target.reset();

  setTimeout(() => toast.classList.remove('show'), 3000);
}

function openModal(title, text) {
  document.getElementById('modal-title').textContent = title;
  const body = document.getElementById('modal-body');
  body.innerHTML = text.split('\n').map(line => `<p>${line}</p>`).join('');
  document.getElementById('modal-backdrop').classList.add('open');
}

function closeModal() {
  document.getElementById('modal-backdrop').classList.remove('open');
}