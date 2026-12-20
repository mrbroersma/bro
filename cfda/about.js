// ABOUT: the "About this course" card at the top of the home page, plus the unit lengths and project names in the unit list, and the grading, supplies and AI sections below it.
// Loaded by index.html after course.js. Text comes from the Course Overview doc in Drive. Edit the words here.
const ABOUT = {
  intro: [
    'Computers, the internet and artificial intelligence shape almost everything you do, from the videos you watch to the jobs you will apply for. This course explains how they actually work and gives you the skills to use them well. We start with AI, because you will use AI tools like Gemini in every unit, and then explore how computers, networks, cybersecurity, data and code fit together.',
    'This is a project-based class. Most days you work through a short lesson with a partner, using your activity guide and this website, and then build your unit project with your group. Each unit is built around one project you can be proud of. This course meets Indiana’s high school computer science requirement.'
  ],
  facts: 'Course 4565 · One semester · 1 credit',
  semesterNote: 'The semester is about 18 weeks long. Dates may shift a little for assemblies, testing and snow days.',
  groupsNote: 'You will work in a project group of up to 4 people that stays together for the whole unit. Every project has a rubric you will see before you start.',
  units: [
    { n: '1', title: 'AI and Emerging Technology', length: '3 weeks', question: 'How does AI work, and when should we trust it?',
      project: 'AI Field Test', about: 'Train your own image-recognition AI in Google’s Teachable Machine, then try to break it. Audit Gemini by asking it 10 questions about a topic your group knows well and scoring its answers. The unit ends with “Tech on Trial,” a short case for or against a real technology, and with our class AI Use Agreement.' },
    { n: '2', title: 'How Computers Work', length: '2 weeks', question: 'What is actually inside the box, and how do the parts work together?',
      project: 'Tech Consultant', about: 'Your group gets a client with a budget and a need, such as a grandparent with low vision or a student who edits video. Research and recommend the right computer, set it up for their needs, write them a simple troubleshooting guide and pitch your choice to the class.' },
    { n: '3', title: 'Networks and the Internet', length: '2 weeks', question: 'How does a message get from my Chromebook to a server across the world?',
      project: 'Network Architect', about: 'Design a computer network for a small business like a coffee shop or a dentist’s office. Draw the network, plan its addresses, explain what happens if the business grows or a part fails, and show how the internet changed that kind of business.' },
    { n: '4', title: 'Cybersecurity and Privacy', length: '3 weeks', question: 'How safe is my data, and what am I trading for convenience?',
      project: 'Security Audit', about: 'Act as security consultants for a fictional family with risky digital habits. Rank their biggest risks, recommend fixes and explain the tradeoffs, figure out what their apps know about them, and explain a copyright problem in a respectful way.' },
    { n: '5', title: 'Data and Analysis', length: '3 weeks', question: 'What can data actually tell us, and what can’t it?',
      project: 'Data Detectives', about: 'Ask a real question about student life, survey our school and clean up the messy data you get back. Create charts and report what your data shows, and what it cannot prove.' },
    { n: '6', title: 'Coding with AI', length: '4 weeks', question: 'How do I get a computer, or an AI, to do exactly what I want?',
      project: 'Build a Tool', about: 'Use Gemini to help write a Python program that solves a real problem, such as a quiz game or a grade calculator. Then read it, test it, fix the bugs the AI made, add a feature on your own and demo your tool to the class.' },
    { n: '★', title: 'Culminating project', length: '1 week', question: 'One project that pulls together skills from the whole semester.',
      project: 'Instead of a final exam', about: 'It counts as a separate grade on your report card, worth 15% of your semester grade. Details will be shared later in the semester.' }
  ],
  gradingNote: 'These categories make up 85% of your semester grade. The culminating project is the other 15%, reported as a separate grade on your report card.',
  grading: [
    ['Unit projects', '60%', 'Six projects, each graded with a rubric'],
    ['Checkpoints and quizzes', '25%', 'Short skill checks and project milestones, such as drafts, prototypes and peer reviews'],
    ['Activity guides and labs', '15%', 'Daily activity guides and smaller activities']
  ],
  needs: [
    'Your charged Chromebook, every day',
    'Your school Google account, including Gemini',
    'A willingness to try things, get them wrong and try again'
  ],
  ai: 'You will use AI tools in every unit, and learning to use them well is part of the course. In Unit 1, we write a class AI Use Agreement together. The basic rule: AI can help you learn, brainstorm and check your work, but the thinking you turn in must be your own. When you use AI on an assignment, be ready to explain what it did and what you did.'
};
