// TrackMed demo interactions. This project stores demo profile data in this browser only.
const $ = (id) => document.getElementById(id);
const readUser = () => {
  try { return JSON.parse(localStorage.getItem("trackmedUser") || "null"); }
  catch { return null; }
};
const saveUser = (user) => localStorage.setItem("trackmedUser", JSON.stringify(user));

document.addEventListener("DOMContentLoaded", () => {
  // SIGN-UP PAGE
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
  }

    // APPOINTMENT PAGE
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
  }

  // PROFILE PAGE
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
  }
});
