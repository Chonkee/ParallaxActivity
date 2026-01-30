// DOM elements
const videoPlayer = document.getElementById('videoPlayer');
const playBtn = document.getElementById('playBtn');
const pauseBtn = document.getElementById('pauseBtn');
const stopBtn = document.getElementById('stopBtn');
const volumeSlider = document.getElementById('volumeSlider');
const volumeValue = document.getElementById('volumeValue');
const statusText = document.getElementById('statusText');
const volumeDisplay = document.getElementById('volumeDisplay');
const eventLog = document.getElementById('eventLog');
const menuToggle = document.getElementById('menuToggle');
const sidePanel = document.getElementById('sidePanel');

// DailyMotion video IDs for suggested videos (known videos)
const videoIds = [
    'x7piq4', // Sample video 1
    'x7x1qw', // Sample video 2
    'x7x1r4', // Sample video 3
    'x7x1rg', // Sample video 4
    'x7x1rq'  // Sample video 5
];

// Function to log events
function logEvent(eventType, details = '') {
    const timestamp = new Date().toLocaleTimeString();
    const logItem = document.createElement('div');
    logItem.className = 'terminal-line';
    logItem.innerHTML = `<span class="timestamp">[${timestamp}]</span><span class="message">${eventType} event fired${details}</span>`;
    eventLog.insertBefore(logItem, eventLog.firstChild);
    
    // Keep only last 50 events
    while (eventLog.children.length > 50) {
        eventLog.removeChild(eventLog.lastChild);
    }
}

// Play button event
playBtn.addEventListener('click', () => {
    statusText.textContent = 'Playing';
    logEvent('PLAY');
});

// Pause button event
pauseBtn.addEventListener('click', () => {
    statusText.textContent = 'Paused';
    logEvent('PAUSE');
});

// Stop button event
stopBtn.addEventListener('click', () => {
    statusText.textContent = 'Stopped';
    logEvent('STOP');
});

// Volume slider event
volumeSlider.addEventListener('input', (e) => {
    const volume = e.target.value;
    volumeValue.textContent = volume + '%';
    volumeDisplay.textContent = volume + '%';
    logEvent('VOLUME CHANGE', `: ${volume}%`);
});

// Menu toggle for mobile
menuToggle.addEventListener('click', () => {
    sidePanel.style.display = sidePanel.style.display === 'none' ? 'flex' : 'none';
});

// Click handler for suggested videos
document.querySelectorAll('.video-card').forEach((videoElement, index) => {
    videoElement.addEventListener('click', () => {
        const videoId = videoIds[index] || videoIds[0];
        // Update the iframe src to load a different DailyMotion video
        videoPlayer.src = `https://www.dailymotion.com/embed/video/${videoId}`;
        logEvent('VIDEO CHANGE', `: Loaded new DailyMotion video (${videoId})`);
        statusText.textContent = 'Loading...';
    });
});

// Log initial state
console.log('MyTube Player initialized with DailyMotion embed');
logEvent('INIT', ': DailyMotion video player ready');