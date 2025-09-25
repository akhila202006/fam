const form = document.getElementById('stepForm');
const leaderboard = document.getElementById('leaderboard');
const progress = document.getElementById('progress');
const totalDisplay = document.getElementById('total');

let stepsData = { Satish: 0, Moukthika: 0, Akhila: 0, Kaushik: 0 };

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value;
  const steps = parseInt(document.getElementById('steps').value);
  if (!isNaN(steps) && steps >= 0) {
    stepsData[name] += steps;
    document.getElementById('steps').value = '';
    updateDisplay();
  }
});

function updateDisplay() {
  // Update leaderboard
  leaderboard.innerHTML = '';
  const sorted = Object.entries(stepsData).sort((a,b) => b[1]-a[1]);
  sorted.forEach(([person, steps], index) => {
    const medal = index===0 ? '🥇' : index===1 ? '🥈' : index===2 ? '🥉' : '🎖️';
    leaderboard.innerHTML += `<li>${medal} ${person}: ${steps} steps</li>`;
  });

  // Update family goal progress
  const total = Object.values(stepsData).reduce((a,b)=>a+b,0);
  const goal = 30000;
  const percent = Math.min(Math.round((total/goal)*100),100);
  progress.style.width = percent + '%';
  progress.textContent = percent + '%';
  totalDisplay.textContent = `Total Steps Today: ${total}`;
}
