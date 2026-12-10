const queueData = {
  Cardiology: { prefix: "A", userNum: 28, servingNum: 22, avgMinsPerPatient: 5 },
  Dermatology: { prefix: "B", userNum: 15, servingNum: 12, avgMinsPerPatient: 10 },
  Pediatrics: { prefix: "C", userNum: 42, servingNum: 38, avgMinsPerPatient: 7 },
  Orthopedics: { prefix: "D", userNum: 10, servingNum: 8, avgMinsPerPatient: 15 }
  };

const deptSelect = document.getElementById("departmentSelect");
const userQueueEl = document.getElementById("userQueue");
const servingEl = document.getElementById("currentlyServing");
const patientsAheadEl = document.getElementById("patientsAhead");
const waitTimeEl = document.getElementById("waitTime");
const refreshBtn = document.getElementById("refreshBtn");

function formatTicket(prefix, num) {
  return `${prefix}-${String(num).padStart(3, "0")}`;
}

function renderQueue(deptName) {
  const data = queueData[deptName];
  const ahead = Math.max(0, data.userNum - data.servingNum);
  const estimatedMins = ahead * data.avgMinsPerPatient;

  userQueueEl.textContent = formatTicket(data.prefix, data.userNum);
  servingEl.textContent = formatTicket(data.prefix, data.servingNum);
  patientsAheadEl.textContent = ahead;
  waitTimeEl.textContent = ahead === 0 ? "Your turn!" : `${estimatedMins} mins`;
}

deptSelect.addEventListener("change", (e) => {
  renderQueue(e.target.value);
});

refreshBtn.addEventListener("click", () => {
  const currentDept = deptSelect.value;
  const data = queueData[currentDept];

  if (data.servingNum < data.userNum) {
    data.servingNum += 1;
  }
  renderQueue(currentDept);
});