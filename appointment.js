<<<<<<< HEAD:script.js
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
=======

const $ = (id) => document.getElementById(id);
const readUser = () => {
  try { return JSON.parse(localStorage.getItem("trackmedUser") || "null"); }
  catch { return null; }
};
const saveUser = (user) => localStorage.setItem("trackmedUser", JSON.stringify(user));

document.addEventListener("DOMContentLoaded", () => {
 
  if (document.body.dataset.page === "signup") {
    const form = $("signupForm");
    const roleRadios = document.querySelectorAll('input[name="role"]');
    const submit = form.querySelector('button[type="submit"]');
    roleRadios.forEach(radio => radio.addEventListener("change", () => {
      document.querySelectorAll(".role-option").forEach(card => card.classList.toggle("selected", card.querySelector("input").checked));
      submit.textContent = `Sign in as ${radio.value.toLowerCase()}`;
    }));
    form.addEventListener("submit", event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const user = { name: $("fullName").value.trim(), role: document.querySelector('input[name="role"]:checked').value };
      saveUser(user);
      $("signupMessage").textContent = `Welcome, ${user.name}! Your demo profile has been saved.`;
      $("signupMessage").className = "form-message success";
      setTimeout(() => location.href = "profile.html", 700);
    });
    $("createAccountLink").addEventListener("click", event => {
      event.preventDefault();
      $("signupMessage").textContent = "Enter your name and password above to create your demo account.";
      $("fullName").focus();
    });
>>>>>>> a619e680a74ba08c6c46be582e2fd44bd3a88fec:appointment.js
  }
}

<<<<<<< HEAD:script.js
function toggleQueueDot(dot) {
  const statusText = dot.parentElement.querySelector('.queue-status');
  if (dot.classList.contains('dot-yellow')) {
    dot.classList.replace('dot-yellow', 'dot-green');
    statusText.textContent = 'In consultation';
  } else {
    dot.classList.replace('dot-green', 'dot-yellow');
    statusText.textContent = 'waiting';
=======

  if (document.body.dataset.page === "appointment") {
    const date = new Date();

    $("todayDate").textContent = date.toLocaleDateString(undefined, {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });

    $("appointmentDate").min = new Date().toISOString().split("T")[0];

    $("appointmentForm").addEventListener("submit", event => {
      event.preventDefault();

      if (!$("appointmentForm").reportValidity()) return;

      const booking = {
        specialty: $("doctor").value,
        date: $("appointmentDate").value,
        time: $("appointmentTime").value,
        reason: $("reason").value.trim()
      };

      localStorage.setItem("trackmedBooking", JSON.stringify(booking));

      $("appointmentMessage").textContent =
        `Appointment request saved for ${booking.specialty} on ${booking.date} at ${booking.time}.`;

      $("appointmentMessage").className = "form-message success";
    });
>>>>>>> a619e680a74ba08c6c46be582e2fd44bd3a88fec:appointment.js
  }
}

<<<<<<< HEAD:script.js
function refreshQueueTracker(reset) {
  if (reset) {
    serving = 22;
  } else if (serving < myNumber) {
    serving++;
=======
  if (document.body.dataset.page === "profile") {
    const user = readUser();
    if (user?.name) $("profileName").textContent = user.name;
    const fields = ["dob", "gender", "blood", "phone", "email", "address"].map(id => $(id));
    const edit = $("editProfileBtn"), cancel = $("cancelEditBtn"), save = $("saveProfileBtn");
    let original = {};
    const setEditing = editing => fields.forEach(field => field.disabled = !editing);
    edit.addEventListener("click", () => {
      original = Object.fromEntries(fields.map(field => [field.id, field.value]));
      setEditing(true); edit.classList.add("hidden"); cancel.classList.remove("hidden"); save.classList.remove("hidden");
      $("editHint").textContent = "Editing your details";
    });
    cancel.addEventListener("click", () => {
      fields.forEach(field => field.value = original[field.id]);
      setEditing(false); edit.classList.remove("hidden"); cancel.classList.add("hidden"); save.classList.add("hidden");
      $("editHint").textContent = "Your details";
      $("profileMessage").textContent = "";
    });
    $("profileForm").addEventListener("submit", event => {
      event.preventDefault();
      if (!$("email").reportValidity()) return;
      setEditing(false); edit.classList.remove("hidden"); cancel.classList.add("hidden"); save.classList.add("hidden");
      $("editHint").textContent = "Changes saved";
      $("profileMessage").textContent = "Your profile information has been updated in this browser.";
      $("profileMessage").className = "form-message success";
      const current = readUser() || {};
      current.name = $("profileName").textContent;
      current.profile = Object.fromEntries(fields.map(field => [field.id, field.value]));
      saveUser(current);
    });
    const stored = readUser()?.profile;
    if (stored) fields.forEach(field => { if (stored[field.id] !== undefined) field.value = stored[field.id]; });
>>>>>>> a619e680a74ba08c6c46be582e2fd44bd3a88fec:appointment.js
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