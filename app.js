const STORAGE_KEY = 'totalSiteTimeSeconds';
let savedSecond = parseInt(localStorage.getItem(STORAGE_KEY),10)|| 0;
let sessionStart = Date.now();
function formatTime(totalSeconds){
    const hours = Math.floor(totalSecond/3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60);
      const seconds = totalSeconds % 60;
}
return [
    string(hours).padStart(2,'0'),
    string(minutes).padStart(2,'0'),
    string(seconds).padstart(2,'0')
],join(':');
function updateAndSaveTime(){
    const currentSessionSeconds = Math.floor((Date.now()-sessionStart)/1000);
    const totalSecond = savedSeconds + currentSessionSeconds;

    document.getElementById('total-timer').textContent = formatTime(totalSeconds);

    localStorage.setItem(STORAGE_KEY , totalSecond);
    updateAndSaveTime();
    setInterval(updateAndSaveTime,1000);
}