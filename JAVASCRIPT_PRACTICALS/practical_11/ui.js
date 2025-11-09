// ui.js — handles dynamic UI and responsive design behavior
import { logEvent } from './helper.js';

// Change background color based on screen size
export function handleViewportChange() {
  if (window.innerWidth < 600) {
    document.body.style.background = '#f0f8ff';
  } else {
    document.body.style.background = 'white';
  }
}

// Add event delegation
export function addDynamicSessions() {
  const sessionsDiv = document.getElementById('sessions');
  sessionsDiv.addEventListener('click', (e) => {
    if (e.target.classList.contains('session')) {
      alert("You selected: " + e.target.textContent);
      logEvent(`Session clicked: ${e.target.textContent}`);
    }
  });
}

// Dynamically add a new session
export function enableAddSession() {
  const button = document.getElementById('addBtn');
  const sessionsDiv = document.getElementById('sessions');

  button.addEventListener('click', () => {
    const newSession = document.createElement('div');
    newSession.classList.add('session');
    newSession.dataset.time = "12:00";
    newSession.textContent = "React Basics - 12:00 PM";
    sessionsDiv.appendChild(newSession);

    logEvent("New session added dynamically!");
    alert("New session added: React Basics - 12:00 PM");
  });
}