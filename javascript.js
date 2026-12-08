function showFormMessage(element, message, success = true) {
    if (!element) return;

    element.classList.toggle("success-message", success);
    element.classList.toggle("info-message", !success);

    element.innerHTML = `
        <span class="message-symbol">${success ? "✓" : "i"}</span>
        <p>${message}</p>
    `;
}

function createQueueNumber(prefix) {
    const key = "trackmedQueueCounter";

    const next = Number(sessionStorage.getItem(key) || "20") + 1;

    sessionStorage.setItem(key, String(next));

    return `${prefix}-${String(next).padStart(3, "0")}`;
}

document.addEventListener("DOMContentLoaded", () => {

    // APPOINTMENT CHECK-IN

    const checkinForm = document.getElementById("checkinForm");

    if (checkinForm) {

        checkinForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!checkinForm.reportValidity()) return;

            const appointmentId =
                document.getElementById("appointmentId").value.trim();

            const department =
                document.getElementById("checkinDepartment").value;

            const message =
                document.getElementById("checkinMessage");

            const queueNumber = createQueueNumber("A");

            showFormMessage(
                message,
                `Demo check-in complete for appointment ${appointmentId} (${department}). Your queue number is <strong>${queueNumber}</strong>.`
            );

        });

    }


    // WALK-IN REGISTRATION

    const walkinForm = document.getElementById("walkinForm");

    if (walkinForm) {

        walkinForm.addEventListener("submit", (event) => {

            event.preventDefault();

            if (!walkinForm.reportValidity()) return;

            const patientName =
                document.getElementById("patientName").value.trim();

            const department =
                document.getElementById("walkinDepartment").value;

            const message =
                document.getElementById("walkinMessage");

            const queueNumber = createQueueNumber("W");

            showFormMessage(
                message,
                `${patientName} has been registered for ${department}. Queue number: <strong>${queueNumber}</strong>.`
            );

            walkinForm.reset();

        });

    }

});