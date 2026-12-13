// Grade 7. Loaded by index.html after course.js. Edit this file to change Grade 7.
// Lesson fields are described at the top of grades/g6.js.
// Plan of record: the Grade 7 Course Overview doc and the Grade 6–CFDA scope and sequence (both approved).
// Full year, twice a week, about 72 meetings. Full rollout fall 2027; the 2026–27 group may start Unit 1 in semester 2.
// Lesson titles (2026-12-13): Unit 1 from the approved Unit 1 overview (7th_CS/Planning/g7-unit1-overview.md and its Google Doc).
// Units 2–5 are DRAFT titles for the course map, not yet approved; change them when each unit overview is written.
// Unit 5's tool (App Lab or other) is still open.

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
      lessons: [
        { n: 1, title: "Your First Program", key: 'g7-u1-l1', status: 'soon', q: "How does a tiny computer show us something?" },
        { n: 2, title: "Light Up the Grid", key: 'g7-u1-l2', status: 'soon', q: "How does a micro:bit know which light to turn on?" },
        { n: 3, title: "Press a Button", key: 'g7-u1-l3', status: 'soon', q: "How does a program know what you did?" },
        { n: 4, title: "Remember a Number", key: 'g7-u1-l4', status: 'soon', q: "How can a program remember something?" },
        { n: 5, title: "What Can It Sense?", key: 'g7-u1-l5', status: 'soon', q: "What can the micro:bit measure?" },
        { n: 6, title: "Watch the Numbers", key: 'g7-u1-l6', status: 'soon', q: "How can we see a reading change over time?" },
        { n: 7, title: "Can We Trust It?", key: 'g7-u1-l7', status: 'soon', q: "How do we know if a sensor's number is right?" },
        { n: 8, title: "Calibrate It", key: 'g7-u1-l8', status: 'soon', q: "How can we fix a sensor that's a little off?" },
        { n: 9, title: "Project: Plan an Experiment", key: 'g7-u1-l9', status: 'soon', q: "How do you ask a question a sensor can answer?" },
        { n: 10, title: "Project: Build the Logger", key: 'g7-u1-l10', status: 'soon', q: "How can a micro:bit collect data on its own?" },
        { n: 11, title: "Project: Collect and Clean", key: 'g7-u1-l11', status: 'soon', q: "How do you turn readings into data you can use?" },
        { n: 12, title: "Project: What Our Data Shows", key: 'g7-u1-l12', status: 'soon', q: "What can our numbers tell us, and what can't they?" }
      ]
    },
    {
      n: 2, title: 'How a Message Gets There', theme: 'blue', draft: true,
      question: 'How does a message find its way across a network?',
      blurb: 'Send messages between micro:bits by radio. Write the rules, called a protocol, for addressing a message, numbering its parts and confirming it arrived.',
      project: { key: 'g7-u2-project', title: 'Pass It On Network', status: 'soon',
        text: 'Your team writes a protocol and the class builds a network that passes messages across the room. Then you test lost and colliding messages and fix your protocol.' },
      lessons: [
        { n: 1, title: "Send a Message", key: 'g7-u2-l1', status: 'soon', q: "How can two micro:bits talk to each other?" },
        { n: 2, title: "Radio Groups", key: 'g7-u2-l2', status: 'soon', q: "How do you send a message to only your partner?" },
        { n: 3, title: "Words, Not Just Numbers", key: 'g7-u2-l3', status: 'soon', q: "How do you send a whole message by radio?" },
        { n: 4, title: "Who Is It For?", key: 'g7-u2-l4', status: 'soon', q: "How does a message know where it's going?" },
        { n: 5, title: "Did It Arrive?", key: 'g7-u2-l5', status: 'soon', q: "How does the sender know a message got there?" },
        { n: 6, title: "Messages in Pieces", key: 'g7-u2-l6', status: 'soon', q: "Why do networks split a message into numbered parts?" },
        { n: 7, title: "Project: Write a Protocol", key: 'g7-u2-l7', status: 'soon', q: "What rules does our network need?" },
        { n: 8, title: "Project: Build Your Protocol", key: 'g7-u2-l8', status: 'soon', q: "How do you turn your rules into code?" },
        { n: 9, title: "Project: Pass It On", key: 'g7-u2-l9', status: 'soon', q: "Can our class network carry a message across the room?" },
        { n: 10, title: "Lost and Crashing Messages", key: 'g7-u2-l10', status: 'soon', q: "What happens when a message is lost or two arrive at once?" },
        { n: 11, title: "Project: Fix and Share", key: 'g7-u2-l11', status: 'soon', q: "How did testing make our protocol better?" },
        { n: 12, title: "From Our Network to the Internet", key: 'g7-u2-l12', status: 'soon', q: "How is our radio network like the internet?" }
      ]
    },
    {
      n: 3, title: 'Secret Messages', theme: 'purple', draft: true,
      question: 'How can a message stay private when anyone can listen in?',
      blurb: 'Learn ciphers from the Caesar shift to the idea behind the lock icon in your browser, and how people protect their devices and accounts.',
      project: { key: 'g7-u3-project', title: 'Encrypted Messenger', status: 'soon',
        text: 'Add encryption to your Unit 2 messenger with a function that takes the key as a parameter. Then try to crack other teams’ messages in the class Cipher Challenge.' },
      lessons: [
        { n: 1, title: "Hide the Message", key: 'g7-u3-l1', status: 'soon', q: "How can you hide a message in plain sight?" },
        { n: 2, title: "Crack the Code", key: 'g7-u3-l2', status: 'soon', q: "How do people break a cipher, and when is that OK?" },
        { n: 3, title: "Better Ciphers", key: 'g7-u3-l3', status: 'soon', q: "How can a cipher be harder to crack?" },
        { n: 4, title: "Encrypt in Code", key: 'g7-u3-l4', status: 'soon', q: "How can a function use a key to scramble a message?" },
        { n: 5, title: "Locks and Keys", key: 'g7-u3-l5', status: 'soon', q: "How does the lock icon in your browser keep a message private?" },
        { n: 6, title: "Protect Your Accounts", key: 'g7-u3-l6', status: 'soon', q: "How do passwords and two-step verification keep accounts safe?" },
        { n: 7, title: "Protect Your Device", key: 'g7-u3-l7', status: 'soon', q: "How do you keep a device safe in the real world?" },
        { n: 8, title: "Project: Encrypted Messenger", key: 'g7-u3-l8', status: 'soon', q: "How do you add a secret key to your messenger?" },
        { n: 9, title: "Project: Cipher Challenge", key: 'g7-u3-l9', status: 'soon', q: "Can another team crack your messages?" },
        { n: 10, title: "Project: Messenger Showcase", key: 'g7-u3-l10', status: 'soon', q: "What made your messages hard to crack?" }
      ]
    },
    {
      n: 4, title: 'Your Digital Footprint', theme: 'orange', draft: true,
      question: 'What should be public, what should stay private, and who decides?',
      blurb: 'Look at the choices you make online: your digital footprint, privacy settings, why many apps require you to be 13, and who doesn’t have reliable internet at home.',
      project: { key: 'g7-u4-project', title: 'First Phone Guide', status: 'soon',
        text: 'Your team makes a guide for fifth graders and their families who are getting a first phone or account.' },
      lessons: [
        { n: 1, title: "Your Digital Footprint", key: 'g7-u4-l1', status: 'soon', q: "What do you leave behind every time you go online?" },
        { n: 2, title: "Public or Private?", key: 'g7-u4-l2', status: 'soon', q: "What should be public, and what should stay private?" },
        { n: 3, title: "Settings That Matter", key: 'g7-u4-l3', status: 'soon', q: "Which privacy settings should you change first?" },
        { n: 4, title: "Why 13?", key: 'g7-u4-l4', status: 'soon', q: "Why do so many apps say you have to be 13?" },
        { n: 5, title: "What Your Clicks Teach the App", key: 'g7-u4-l5', status: 'soon', q: "How does an app decide what to show you next?" },
        { n: 6, title: "Who's Left Out?", key: 'g7-u4-l6', status: 'soon', q: "What happens to people who don't have internet at home?" },
        { n: 7, title: "Project: First Phone Guide", key: 'g7-u4-l7', status: 'soon', q: "What does a fifth grader need to know before their first phone?" },
        { n: 8, title: "Project: Share the Guide", key: 'g7-u4-l8', status: 'soon', q: "How do you explain this to younger students and their families?" }
      ]
    },
    {
      n: 5, title: 'Design an App for Someone Else', theme: 'green', draft: true,
      question: 'How do you build something that works for people who aren’t like you?',
      blurb: 'Interview a real client, sketch screens on paper, build the app, check it for accessibility, watch your client use it, and make it better.',
      project: { key: 'g7-u5-project', title: 'App for a Client', status: 'soon',
        text: 'Your team builds a small app for a real client, such as a teacher, a younger student or the school office, and shows it at the end-of-year showcase.' },
      lessons: [
        { n: 1, title: "What Makes a Good App?", key: 'g7-u5-l1', status: 'soon', q: "What makes an app easy and useful for the person using it?" },
        { n: 2, title: "Meet the App Editor", key: 'g7-u5-l2', status: 'soon', q: "How do you design a screen and make it do something?" },
        { n: 3, title: "Buttons and Events", key: 'g7-u5-l3', status: 'soon', q: "How does an app respond when you tap something?" },
        { n: 4, title: "Apps That Remember", key: 'g7-u5-l4', status: 'soon', q: "How does an app keep track of information?" },
        { n: 5, title: "Apps That Decide", key: 'g7-u5-l5', status: 'soon', q: "How does an app choose what to show?" },
        { n: 6, title: "Write It Once", key: 'g7-u5-l6', status: 'soon', q: "How can a function keep an app's code short and clear?" },
        { n: 7, title: "More Than One Screen", key: 'g7-u5-l7', status: 'soon', q: "How do you move between screens in an app?" },
        { n: 8, title: "Project: Interview Your Client", key: 'g7-u5-l8', status: 'soon', q: "What does your client really need?" },
        { n: 9, title: "Project: Define the Problem", key: 'g7-u5-l9', status: 'soon', q: "What exactly should your app do, and what shouldn't it?" },
        { n: 10, title: "Project: Sketch on Paper", key: 'g7-u5-l10', status: 'soon', q: "What will each screen look like?" },
        { n: 11, title: "Project: Paper Prototype Test", key: 'g7-u5-l11', status: 'soon', q: "Does your client understand your sketches?" },
        { n: 12, title: "Project: Build the Screens", key: 'g7-u5-l12', status: 'soon', q: "How do your sketches become real screens?" },
        { n: 13, title: "Project: Make It Work", key: 'g7-u5-l13', status: 'soon', q: "How do you connect the buttons to code?" },
        { n: 14, title: "Project: Add the Logic", key: 'g7-u5-l14', status: 'soon', q: "How do variables and decisions make the app useful?" },
        { n: 15, title: "Apps for Everyone", key: 'g7-u5-l15', status: 'soon', q: "Can everyone read and use your app?" },
        { n: 16, title: "Project: Credit and Comments", key: 'g7-u5-l16', status: 'soon', q: "Who made the parts of your app, and could someone else read your code?" },
        { n: 17, title: "Project: Client Test", key: 'g7-u5-l17', status: 'soon', q: "What happens when your client uses the app?" },
        { n: 18, title: "Project: Improve From What You Saw", key: 'g7-u5-l18', status: 'soon', q: "Which changes will help your client most?" },
        { n: 19, title: "Design a Better Device", key: 'g7-u5-l19', status: 'soon', q: "How would you improve a device we use every day?" },
        { n: 20, title: "Project: Fix and Polish", key: 'g7-u5-l20', status: 'soon', q: "What will make the app feel finished?" },
        { n: 21, title: "Project: Second Client Test", key: 'g7-u5-l21', status: 'soon', q: "Did your changes work for your client?" },
        { n: 22, title: "Project: User Directions", key: 'g7-u5-l22', status: 'soon', q: "How will someone new learn to use your app?" },
        { n: 23, title: "Project: Showcase Prep", key: 'g7-u5-l23', status: 'soon', q: "How will you show your app to an audience?" },
        { n: 24, title: "Project: App Showcase", key: 'g7-u5-l24', status: 'soon', q: "What are you proud of, and what would you change?" }
      ]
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
