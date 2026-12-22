// Shared settings for bro.monster/cs. Loaded first; each grade file in grades/ adds itself to SITE.grades.
// Layout and styles follow the CFDA site (/cfda/) so every course looks the same.

// The copy service (Apps Script web app). A guide button opens SCRIPT_URL?a=<key>.
const SCRIPT_URL = 'https://script.google.com/a/macros/dmcsemail.org/s/AKfycbzbFMejt0eoHZ5VyjCDg1ZqWB5XvNC8V7-2oOq8iYImcwRpbBEMeIV5jUn0e_Hb8p0l/exec';

// Which lessons are open, as a CSV with columns key,open (the registry's "Website" tab, published to the web).
// If it's empty, every lesson shows "Not open yet".
const STATUS_URL = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vS3Y6aJuPCsq3oookTnhnZ8WrRMWppMpDOjgdkTgL8hQom_gaMC6QbSFi6jKtg7VKR9tTEBIHD56Of2/pub?gid=7001&single=true&output=csv';

// The new assignment system ("All My Classes" script + "Assignment Registry (new system)"), being tested.
// Lessons whose key starts with one of NEW_KEYS use it; every other lesson keeps using the two settings above.
// NEW_STATUS_URL: the new registry's Website tab, published to the web as CSV. Empty: those lessons show "Not open yet".
const NEW_KEYS = ['g6-', 'g7-', 'g8-'];   // every CS grade is on the new system: Grade 7 2026-12-13, Grade 8 (semester 2) and Grade 6 2026-12-17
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
    url: '/cfda/'
  }
};

// Indiana Computer Science standards (grades 6-8), word for word. A lesson lists its codes in standards: [...].
// essential: Indiana marks it (E), to be mastered by the end of grade 8. Add each one the first time a lesson uses it.
const STANDARDS = {
  '6-8.CD.2': { text: 'Systematically identify and fix problems (i.e., troubleshoot) with computing devices and their components (e.g., checklist, decision tree, flowchart).' },
  '6-8.DI.1': { text: 'Decompose (i.e., break down) problems into smaller, more manageable subsets by applying the algorithmic problem solving steps to make the possible solutions easier to follow, test, and debug.', essential: true },
  '6-8.DI.3': { text: 'Describe that data can be represented in multiple encoding schemes such as binary, RGB values (e.g., red, green, and blue intensity), and hexadecimal codes.' },
  '6-8.DI.4': { text: 'Create visuals such as flowcharts, diagrams, and pseudocode to represent complex problems as algorithms.', essential: true },
  '6-8.PA.1': { text: 'Design and iteratively develop programs that combine the following: sequencing, looping (including nested loops), conditionals (including compound conditionals), expressions, variables, functions, and parameters.', essential: true },
  '6-8.PA.2': { text: 'Systematically test and refine programs using a range of test cases.', essential: true },
  '6-8.PA.3': { text: 'Incorporate existing code, media, and libraries into original programs and give attribution.' },
  '6-8.PA.4': { text: 'Document programs in order to make them easier to follow, test, and debug.' },
  '6-8.CD.3': { text: 'Recommend improvements to the design of computing devices based on analysis of how users interact with the devices.', essential: true },
  '6-8.IC.2': { text: 'Discuss issues of bias and accessibility in the design of existing technologies.' },
  '6-8.NI.1': { text: 'Explain how physical and cybersecurity measures protect electronic information.', essential: true },
  '6-8.IC.1': { text: 'Exhibit legal and ethical behaviors when using technology and information and discuss the consequences of misuse.', essential: true },
  '6-8.CD.1': { text: "Design projects that combine hardware and software components to collect and exchange data.", essential: true },
  '6-8.CD.4': { text: "Describe what distinguishes humans from machines, focusing on ways we can communicate, as well as ways in which computers use models of intelligent behavior (e.g., robot motion, speech and language understanding, and computer vision)." },
  '6-8.DI.2': { text: "Collect data using computational tools (e.g., sensors, inputs like microphones) and transform the data to make it more useful and reliable." },
  '6-8.IC.3': { text: "Collaborate with many contributors through strategies such as crowdsourcing or surveys when creating a computational artifact." },
  '6-8.IC.4': { text: "Describe tradeoffs between allowing information to be public and keeping information private and secure. (Review)" },
  '6-8.IC.5': { text: "Discuss how unequal distribution and participation in technology and computer science disadvantages marginalized populations." },
  '6-8.NI.2': { text: "Model the role of protocols in transmitting data across networks and the internet.", essential: true },
  '6-8.NI.3': { text: "Apply multiple methods of encryption to model the secure transmission of information." }
};
