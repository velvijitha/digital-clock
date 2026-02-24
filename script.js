const clockEl = document.getElementById('digitalClock');
const timezoneSelect = document.getElementById('timezone');
const formatToggle = document.getElementById('formatToggle');

// All timezones
const timezones = Intl.supportedValuesOf('timeZone');

// Populate dropdown
timezones.forEach(tz => {
  const option = document.createElement('option');
  option.value = tz;
  option.textContent = tz.replace('_', ' ');
  timezoneSelect.appendChild(option);
});

// Function to update clock
function updateClock() {
  const timezone = timezoneSelect.value;
  const now = new Date();
  const use24Hour = formatToggle.checked;

  const options = {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: !use24Hour,
    timeZone: timezone
  };

  clockEl.textContent = now.toLocaleTimeString('en-US', options);
}

// Update every second
setInterval(updateClock, 1000);

// Update instantly on changes
timezoneSelect.addEventListener('change', updateClock);
formatToggle.addEventListener('change', updateClock);

// Default to local timezone
timezoneSelect.value = Intl.DateTimeFormat().resolvedOptions().timeZone;
updateClock();
