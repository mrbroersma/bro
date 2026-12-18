// Shared settings for cs.dmcsemail.org. Loaded first; each grade file in grades/ adds itself to SITE.grades.
// Layout and styles follow the CFDA site (cfda.dmcsemail.org) so every course looks the same.

// The copy service (Apps Script web app). A guide button opens SCRIPT_URL?a=<key>.
const SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbzbFMejt0eoHZ5VyjCDg1ZqWB5XvNC8V7-2oOq8iYImcwRpbBEMeIV5jUn0e_Hb8p0l/exec';

// Which lessons are open, as a CSV with columns key,open (the registry's "Website" tab, published to the web).
// If it's empty, every lesson shows "Not open yet".
const STATUS_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3Y6aJuPCsq3oookTnhnZ8WrRMWppMpDOjgdkTgL8hQom_gaMC6QbSFi6jKtg7VKR9tTEBIHD56Of2/pub?gid=7001&single=true&output=csv';

// The new assignment system ("All My Classes" script + "Assignment Registry (new system)"), being tested.
// Lessons whose key starts with one of NEW_KEYS use it; every other lesson keeps using the two settings above.
// NEW_STATUS_URL: the new registry's Website tab, published to the web as CSV. Empty: those lessons show "Not open yet".
const NEW_KEYS = ['g7-', 'g8-', 'g6-u2-l2'];   // g6-u2-l2 moved 2026-12-13; all of Grade 8 moved 2026-12-17 (semester 2); the rest of Grade 6 stays on the old system
const NEW_SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbxYTRUeeUmyBpnyJaWnOhgzpFA6ApII1OsIJqfnsyvryiAoQ7Uf2vOV3nvtY-reKOGm/exec';
const NEW_STATUS_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSCjI57jUKDd7q4bxyAsVkO63cbknBT287kzyrmZUROg1YyBbmmDW-lgPHax49tZnjCou6IAoO5AWAT/pub?gid=1&single=true&output=csv';

// Unit color themes, the same six CFDA uses.
const THEMES = {
  blue:   { main: '#1F5FA8', light: '#E3EDF8', dark: '#1F2A44' },
  green:  { main: '#2E7D32', light: '#E5F2E5', dark: '#1B4720' },
  teal:   { main: '#13807A', light: '#E0F2F1', dark: '#0B4542' },
  orange: { main: '#B5520F', light: '#FCEBDD', dark: '#6B2E06' },
  purple: { main: '#5B3FA0', light: '#EEE8F8', dark: '#1F2A44' },
  red:    { main: '#B42B2B', light: '#F9E3E1', dark: '#5E1515' }
};

const SITE = {
  title: 'Computer Science',
  school: 'DeMotte Christian Middle School',
  grades: [],
  // Grades without a grade file yet show as "Coming soon" on the home page.
  soon: [],
  // Shown on the home page after the middle school grades.
  cfda: {
    title: 'CFDA: Computing Foundations for a Digital Age',
    text: 'High school computer science.',
    url: 'https://cfda.dmcsemail.org/'
  }
};
