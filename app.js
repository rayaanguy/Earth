const STORAGE_KEY = 'totalSiteTimeSeconds';
let savedSecond = parseInt(localStorage.getItem(STORAGE_KEY),10)|| 0;
let sessionStart = Date.now();
function formatTime(totalSeconds){
    const
}