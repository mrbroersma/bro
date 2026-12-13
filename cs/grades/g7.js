// Grade 7. Loaded by index.html after course.js. Edit this file to change Grade 7.
// Lesson fields are described at the top of grades/g6.js.
// Plan of record: the Grade 7 Course Overview doc and the Grade 6–CFDA scope and sequence (both approved).
// Full year, twice a week, about 72 meetings. Full rollout fall 2027; the 2026–27 group may start Unit 1 in semester 2.
// Skeleton only (2026-12-12): units and projects, no lessons yet. Lesson keys will be g7-u<unit>-l<lesson>.

SITE.grades.push({
  n: 7,
  title: 'Grade 7 Computer Science',
  question: 'How does information get measured, sent and kept safe?',
  intro: [
    'Seventh grade is about information: how computers measure the world, how a message travels from one device to another, how to keep it private, and how to design technology for people who aren’t like you.',
    'Most units use the micro:bit, a small computer with lights, buttons, sensors and a radio that you program in MakeCode. At the end of the year you will build an app for a real client.'
  ],
  units: [
    {
      n: 1, title: 'Sensing the School', theme: 'teal',
      question: 'What can a tiny computer measure, and can we trust its numbers?',
      blurb: 'Meet the micro:bit: light up its LEDs, use its buttons and download your code to it. Then program it to measure light, temperature and sound. Find out how accurate its readings are, calibrate them, and run an experiment of your own.',
      project: { key: 'g7-u1-project', title: 'Sensor Experiment', status: 'soon',
        text: 'Your team designs and runs an experiment with a micro:bit sensor: what to measure, how to make the readings accurate, and what your numbers can and can’t tell you.' },
      lessons: []
    },
    {
      n: 2, title: 'How a Message Gets There', theme: 'blue',
      question: 'How does a message find its way across a network?',
      blurb: 'Send messages between micro:bits by radio. Write the rules, called a protocol, for addressing a message, numbering its parts and confirming it arrived.',
      project: { key: 'g7-u2-project', title: 'Pass It On Network', status: 'soon',
        text: 'Your team writes a protocol and the class builds a network that passes messages across the room. Then you test lost and colliding messages and fix your protocol.' },
      lessons: []
    },
    {
      n: 3, title: 'Secret Messages', theme: 'purple',
      question: 'How can a message stay private when anyone can listen in?',
      blurb: 'Learn ciphers from the Caesar shift to the idea behind the lock icon in your browser, and how people protect their devices and accounts.',
      project: { key: 'g7-u3-project', title: 'Encrypted Messenger', status: 'soon',
        text: 'Add encryption to your Unit 2 messenger with a function that takes the key as a parameter. Then try to crack other teams’ messages in the class Cipher Challenge.' },
      lessons: []
    },
    {
      n: 4, title: 'Your Digital Footprint', theme: 'orange',
      question: 'What should be public, what should stay private, and who decides?',
      blurb: 'Look at the choices you make online: your digital footprint, privacy settings, why many apps require you to be 13, and who doesn’t have reliable internet at home.',
      project: { key: 'g7-u4-project', title: 'First Phone Guide', status: 'soon',
        text: 'Your team makes a guide for fifth graders and their families who are getting a first phone or account.' },
      lessons: []
    },
    {
      n: 5, title: 'Design an App for Someone Else', theme: 'green',
      question: 'How do you build something that works for people who aren’t like you?',
      blurb: 'Interview a real client, sketch screens on paper, build the app, check it for accessibility, watch your client use it, and make it better.',
      project: { key: 'g7-u5-project', title: 'App for a Client', status: 'soon',
        text: 'Your team builds a small app for a real client, such as a teacher, a younger student or the school office, and shows it at the end-of-year showcase.' },
      lessons: []
    }
  ],
  grading: [
    ['Unit projects', '45%', 'Five projects, each graded with a rubric'],
    ['Activity guides', '30%', 'Your daily activity guide for each lesson'],
    ['Quizzes and checkpoints', '25%', 'Short quizzes about every five lessons, and project milestones such as plans, prototypes and user tests']
  ],
  needs: ['Your charged Chromebook, every day', 'Your school Google account', 'Your class Code.org account, which your teacher sets up for you', 'A willingness to try things, get them wrong and try again', 'micro:bits are provided in class and stay in the classroom.'],
  ai: 'You will not use AI chatbots in seventh grade. In Unit 4 you will look at how apps use what you do online. In eighth grade you will train an AI model yourself.'
});
