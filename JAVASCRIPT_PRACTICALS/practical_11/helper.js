// helper.js — contains reusable utilities

// Function to format time properly (MM:SS)
export function formatTime(minutes, seconds) {
  return `${minutes}:${seconds < 10 ? '0' + seconds : seconds}`;
}

// Function to log events (for debugging)
export function logEvent(message) {
  console.log(`[Event Log] ${message}`);
}