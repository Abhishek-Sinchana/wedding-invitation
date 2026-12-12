'use strict';

const weddingDate = new Date(document.body.dataset.weddingDate);
const countdownParts = {
  days: document.getElementById('days'),
  hours: document.getElementById('hours'),
  minutes: document.getElementById('minutes'),
  seconds: document.getElementById('seconds')
};

function updateCountdown() {
  const remaining = weddingDate.getTime() - Date.now();
  if (remaining <= 0) {
    Object.values(countdownParts).forEach((part) => { part.textContent = '0'; });
    return;
  }

  const totalSeconds = Math.floor(remaining / 1000);
  const values = {
    days: Math.floor(totalSeconds / 86400),
    hours: Math.floor((totalSeconds % 86400) / 3600),
    minutes: Math.floor((totalSeconds % 3600) / 60),
    seconds: totalSeconds % 60
  };
  Object.entries(values).forEach(([unit, value]) => {
    countdownParts[unit].textContent = String(value).padStart(2, '0');
  });
}

updateCountdown();
window.setInterval(updateCountdown, 1000);

document.getElementById('share-button').addEventListener('click', async () => {
  const status = document.getElementById('share-status');
  try {
    await navigator.clipboard.writeText(window.location.href);
    status.textContent = 'Invitation link copied!';
  } catch (error) {
    status.textContent = 'Copy this page URL from your browser to share the invitation.';
  }
});

document.getElementById('calendar-button').addEventListener('click', () => {
  const start = weddingDate.toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}/, '');
  const endDate = new Date(weddingDate.getTime() + 4 * 60 * 60 * 1000);
  const end = endDate.toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}/, '');
  const event = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Alex and Jamie//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    `DTSTAMP:${new Date().toISOString().replaceAll('-', '').replaceAll(':', '').replace(/\.\d{3}/, '')}`,
    `DTSTART:${start}`,
    `DTEND:${end}`,
    'SUMMARY:Alex & Jamie are getting married!',
    'LOCATION:The Garden House, 123 Orchard Lane, Your City',
    'END:VEVENT',
    'END:VCALENDAR'
  ].join('\r\n');
  const file = new Blob([event], { type: 'text/calendar;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(file);
  link.download = 'alex-and-jamie-wedding.ics';
  link.click();
  URL.revokeObjectURL(link.href);
});
