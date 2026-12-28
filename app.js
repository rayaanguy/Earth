const STORAGE_KEY = 'totalSiteTimeSeconds';
let savedSeconds = parseInt(localStorage.getItem(STORAGE_KEY), 10) || 0;
let sessionStart = Date.now();

function formatTime(totalSeconds) {
    const hours = Math.floor((totalSeconds) / 3600);
    const minutes = Math.floor((totalSeconds % 3600) / 60);
    const seconds = totalSeconds % 60;

    return [
        String(hours).padStart(2, '0'),
        String(minutes).padStart(2, '0'),
        String(seconds).padStart(2, '0')
    ].join(':');
}

function updateAndSaveTime() {
    const currentSessionSeconds = Math.floor((Date.now() - sessionStart) / 1000);
    const totalSeconds = savedSeconds + currentSessionSeconds;

    document.getElementById('total-timer').textContent = formatTime(totalSeconds);
    localStorage.setItem(STORAGE_KEY, totalSeconds);
}

updateAndSaveTime();
setInterval(updateAndSaveTime, 1000);
document.addEventListener("DOMContentLoaded", () => {})
const boxes = document.getElementById("write").children ;
const btn = document.getElementById("cyclebtn");
let currentIndex = 0; 

btn.addEventListener("click" , () => {
boxes[currentIndex].classList.remove("active");
currentIndex = (currentIndex + 1) % boxes.length;
boxes[currentIndex].classList.add("active")
})

function grade() {
      let score = 0;
      document.querySelectorAll('input:checked').forEach(ans => score += Number(ans.value));
      document.getElementById('result').innerText = "Score: " + score + " / 3";
    }
