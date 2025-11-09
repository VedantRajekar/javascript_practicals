// main.js — central script importing all modules
import { startCountdown, highlightActiveSession } from './timer.js';
import { handleViewportChange, addDynamicSessions, enableAddSession } from './ui.js';

// Select countdown display
const countdownDisplay = document.getElementById('countdown');

// Start countdown (5 minutes = 300 seconds)
startCountdown(300, countdownDisplay);

// Highlight the active session every minute
setInterval(highlightActiveSession, 60000);
highlightActiveSession();

// Responsive background
window.addEventListener('resize', handleViewportChange);
handleViewportChange();

// Enable event delegation
addDynamicSessions();

// Enable adding new session dynamically
enableAddSession();