// Grade 7. Loaded by index.html after course.js. Edit this file to change Grade 7.
// Lesson fields are described at the top of grades/g6.js.
// Plan of record: the Grade 7 Course Overview doc and the Grade 6–CFDA scope and sequence (both approved).
// Full year, twice a week, about 72 meetings. Full rollout fall 2027; the 2026–27 group may start Unit 1 in semester 2.
// Lesson titles (2026-12-13): Unit 1 from the approved Unit 1 overview (7th_CS/Planning/g7-unit1-overview.md and its Google Doc).
// Units 2–5 are DRAFT titles for the course map, not yet approved; change them when each unit overview is written.
// Unit 5's tool (App Lab or other) is still open.

// The micro:bit troubleshooting checklist (6-8.CD.2), shown on Lessons 1 and 10.
const TROUBLESHOOT = {
  "title": "micro:bit troubleshooting checklist",
  "intro": "When your program doesn't show up on the micro:bit, try these steps in order. Stop when it works.",
  "steps": [
    "Is the USB cable pushed in at both ends? Does the small light on the back of the micro:bit come on?",
    "Did you click Download, and does MakeCode say the micro:bit is connected? If not, connect it again.",
    "If the download saved as a file instead, drag the .hex file onto the MICROBIT drive in the Files app.",
    "Is it the right program? Check the project name in MakeCode.",
    "Press the reset button on the back of the micro:bit.",
    "Try another cable, then another micro:bit. If it still doesn't work, write down what you tried and ask your teacher."
  ]
};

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
        {
          n: 1,
          title: "Your First Program",
          key: 'g7-u1-l1',
          status: 'ready', blocks: [["on-start", "on start", "Basic", "Runs the blocks inside it one time, when the micro:bit turns on."], ["forever", "forever", "Basic", "Runs the blocks inside it over and over. Every new project starts with it."], ["show-icon", "show icon", "Basic", "Shows a picture you pick from the list, like a heart or a smiley."], ["show-string", "show string [\"Hello!\"]", "Basic", "Scrolls words across the LEDs, one letter at a time. Click the words to type your own."]],
          q: "How does a tiny computer show us something?",
          about: ["Today you meet the micro:bit, a computer smaller than a credit card. You will write your first program in MakeCode, test it on the screen, then send it to a real micro:bit and watch it run.", "If it doesn't work the first time, that's normal. You'll learn a short checklist that fixes most problems."],
          review: { "text": ["A <b>program</b> is a list of instructions. The micro:bit runs its blocks in order, from top to bottom. When you swapped show icon and show string, the order on the micro:bit swapped too.", "The <b>simulator</b> is a pretend micro:bit on the screen, so you test there first. Then you <b>download</b> the program to the real micro:bit. When the real micro:bit doesn’t work, you <b>troubleshoot</b>: follow the checklist one step at a time, starting with the cable."],"big": "A program is a list of instructions. You test it in the simulator, then download it to the real micro:bit.", "words": [["micro:bit", "A tiny computer with 25 lights, two buttons and sensors.", "The board your pair shares in class"], ["program", "A list of instructions a computer follows in order.", "show icon ♥, then show string \"Hi\""], ["simulator", "A pretend micro:bit on the screen for testing your code.", "The micro:bit picture on the left side of MakeCode"], ["download", "Copy your program from the computer onto the micro:bit.", "Click Download, and the heart shows on the real board"], ["troubleshoot", "Find and fix a problem one step at a time.", "Checking the cable before trying a new micro:bit"]]},
          plan: ["Warm-up: Computers That Show Things", "Read This First: What Is a Program?", "Part 1: Build and Test in the Simulator", "Part 2: Download and Troubleshoot", "Wrap Up"],
          checks: [{"label": "Check: Order", "when": "after Question 2", "html": "<p>Your program shows <b>your picture first</b>, then your name scrolls across. When you swapped the blocks, your name scrolled <b>first</b> and then the picture showed.</p><p>The micro:bit runs the blocks in order, from top to bottom. Change the order, and you change what happens.</p><p>If yours is different, add one sentence to Question 2 saying what you see now.</p>"}, {"label": "Check: The checklist", "when": "after Question 4", "html": "<p>The checklist starts with the <b>quickest and most common</b> fixes. A loose cable happens a lot and takes two seconds to check. A broken micro:bit is rare, and swapping it takes longer.</p><p>Troubleshooting means testing one thing at a time, in order, so you know what fixed it.</p><p>If yours is different, add one sentence to Question 4 saying what you see now.</p>"}],
          finish: ["Warm-up: Question 1 is answered.", "Part 1: Question 2 has all three rows, and you opened the check.", "Part 2: Question 3 has at least one row. Question 4 is answered, and you opened the check.", "Part 2: Question 5 has your share link, screenshot and whether the real micro:bit matched.", "Wrap Up: Question 6 uses program, simulator and download."],
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}],
          checklist: TROUBLESHOOT
        },
        {
          n: 2,
          title: "Light Up the Grid",
          key: 'g7-u1-l2',
          status: 'ready', blocks: [["plot", "plot x [ ] y [ ]", "Led", "Turns on one LED. Type its x (across) and y (down)."], ["unplot", "unplot x [ ] y [ ]", "Led", "Turns off one LED."], ["pause", "pause (ms) [100]", "Basic", "Waits before the next block runs. 1000 ms is 1 second."]], last: "Last time, you wrote your first program. Its blocks ran in order, from top to bottom, and you tested it in the simulator before you downloaded it to the real micro:bit.",
          q: "How does a micro:bit know which light to turn on?",
          about: ["The micro:bit's lights are arranged in a 5 by 5 grid. Today you learn how to point to any one of those lights with two numbers, then turn lights on and off to draw your own picture."],
          review: {"text": ["The 25 <b>LEDs</b> are in a 5 by 5 grid. A <b>coordinate</b> (x, y) names one of them. <b>x</b> counts across from the left and <b>y</b> counts <b>down</b> from the top. Both start at 0, so (0, 0) is the top-left LED and (4, 4) is the bottom-right.", "<b>plot x [4] y [0]</b> turned on the top-right LED. You predicted which LEDs a program would light before you ran it, drew your own picture with plot blocks, and used <b>pause</b> and <b>unplot</b> to make one LED wink."], "big": "Every LED has an address: (x, y). x counts across from 0, and y counts down from 0.", "words": [["LED", "A tiny light. The micro:bit has 25 of them.", "The center light of the grid"], ["coordinate", "A pair of numbers (x, y) that gives the position of one LED.", "(4, 0) is the top-right LED"], ["x", "How far across from the left side, starting at 0.", "x = 0 is the left column"], ["y", "How far down from the top, starting at 0.", "y = 4 is the bottom row"]]},
          plan: ["Warm-up: Last Time", "Read This First: Every LED Has an Address", "Part 1: Find the LED", "Part 2: Predict, Then Draw", "Wrap Up"],
          checks: [{"label": "Check: Find the LED", "when": "after Question 2", "html": "<p><b>B</b> is (0, 4): far left, bottom row. <b>C</b> is (4, 1): far right, second row from the top. <b>D</b> is (1, 3): second from the left, fourth row down.</p><p>Remember: x (across) comes first, y (down) comes second, and both start at 0.</p><p>If yours is different, add one sentence to Question 2 saying what you see now.</p>"}, {"label": "Check: Predict", "when": "after Question 3", "html": "<p>The program lights a <b>diagonal line</b> from the bottom-left corner (0, 4) up to the top-right corner (4, 0).</p><p>Why up? y counts <b>down</b>, so y = 4 is the bottom row and y = 0 is the top row. As x goes up, y goes down.</p><p>If yours is different, add one sentence to Question 3 saying what you see now.</p>"}],
          finish: ["Warm-up: Question 1 is answered.", "Part 1: Question 2 has B, C and D, and you opened the check.", "Part 2: Question 3 has your X’s and what the simulator showed, and you opened the check.", "Part 2: Question 4 has your plan, share link, screenshot and what happened on the real micro:bit.", "Wrap Up: Question 5 uses coordinate, x and y."],
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 3,
          title: "Press a Button",
          key: 'g7-u1-l3',
          status: 'ready', blocks: [["on-button", "on button [A] pressed", "Input", "An event. The blocks inside run every time you press that button. Click A to pick B or A+B."], ["on-shake", "on [shake]", "Input", "An event. The blocks inside run every time you shake the micro:bit."], ["clear-screen", "clear screen", "Basic › … more", "Turns off every LED."]], last: "Last time, you learned that every LED has an address, (x, y). x counts across from 0 and y counts down from 0. You turned lights on and off to draw your own picture.",
          q: "How does a program know what you did?",
          about: ["A program can wait for you to do something, like press a button or shake the micro:bit, and then react. Today you build a program that does something different for button A, button B and a shake."],
          review: {"text": ["An <b>input</b> goes into the micro:bit, like pressing a button or shaking it. An <b>output</b> is what it does, like showing a picture. An <b>event</b> is something that happens, and code inside an event block waits until that event happens, then runs every time it happens again.", "You built <b>on button A pressed</b> (a heart), <b>on button B pressed</b> (a smiley) and <b>on shake</b> (clear screen). Each event runs on its own, so what the LEDs show at the end depends on the last input."], "big": "An event is something that happens. Code inside an event block runs every time that event happens.", "words": [["input", "Information that goes into a device.", "Pressing button A"], ["output", "What a device does or shows.", "A smiley face on the LEDs"], ["event", "Something that happens that a program can react to.", "on button A pressed"], ["button", "A part you press to give the micro:bit an input.", "Button B on the right side"]]},
          plan: ["Warm-up: Last Time", "Read This First: Inputs, Outputs and Events", "Part 1: Buttons A and B", "Part 2: Shake It, and Test for Real", "Wrap Up"],
          checks: [{"label": "Check: Inputs and outputs", "when": "after Question 3", "html": "<p><b>Question 2:</b> a heart showing = <b>output</b>. Shaking = <b>input</b>. Your name scrolling = <b>output</b>. Pressing B = <b>input</b>. Inputs go <b>into</b> the micro:bit. Outputs are what it <b>does</b>.</p><p><b>Question 3:</b> A shows a heart, B shows a smiley, and pressing A again shows the heart again. The code in an event block runs <b>every time</b> its event happens.</p><p>If yours is different, add one sentence saying what you see now.</p>"}, {"label": "Check: Predict", "when": "after Question 4", "html": "<p><b>B, then A:</b> a heart. The last input was A.</p><p><b>A, then shake:</b> nothing. The heart shows, then the shake clears the screen.</p><p><b>Shake, then B, then B:</b> a smiley. Pressing B again shows the same smiley.</p><p>The LEDs show whatever the <b>last</b> event did. If yours is different, add one sentence to Question 4 saying what you see now.</p>"}],
          finish: ["Warm-up: Question 1 is answered.", "Part 1: Questions 2 and 3 are filled in, and you opened the check.", "Part 2: Question 4 has your predictions and what the real micro:bit showed, and you opened the check.", "Part 2: your share link and screenshot are in the table.", "Wrap Up: Question 5 uses input, event and output."],
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 4,
          title: "Remember a Number",
          key: 'g7-u1-l4',
          status: 'ready', blocks: [["set-count", "set [count] to [0]", "Variables", "Puts a value in the variable. Make the variable first with Make a Variable…"], ["change-count", "change [count] by [1]", "Variables", "Adds to the value in the variable. 3 becomes 4."], ["show-number", "show number [0]", "Basic", "Shows a number on the LEDs. Drag a variable onto the 0 to show its value."], ["if-then", "if [true] then", "Logic", "Runs the blocks inside only when the condition is true."], ["compare-count", "[count] = [5]", "Logic", "True when the two sides are equal. Click = to pick another sign."]], last: "Last time, you made the micro:bit react to button A, button B and a shake. Each one is an event, and the code inside an event block runs every time that event happens.",
          q: "How can a program remember something?",
          about: ["Programs need to remember things, like a score or how many times a button was pressed. Today you make a counter that goes up each time you press a button, and use an if block to start it over. This lesson ends with Quiz 1."],
          review: {"text": ["A <b>variable</b> is a named box that holds a <b>value</b>. You made one called <b>count</b>. <b>set count to 0</b> put 0 in the box, and <b>change count by 1</b> added 1 each time you pressed A. A variable that goes up like that is a <b>counter</b>.", "Then you added an <b>if</b> block: <b>if count = 5 then set count to 0</b>. The code inside an if runs only when its condition is true, so on the 5th press the count started over and the micro:bit showed 0."], "big": "A variable is a named box that holds a value. The program can change the value and check it.", "words": [["variable", "A named place where a program keeps a value.", "A variable called count"], ["value", "What is stored in a variable right now.", "count is 3"], ["counter", "A variable that goes up by 1 each time something happens.", "change count by 1"], ["if", "A block that runs code only when something is true.", "if count = 10, set count to 0"]]},
          plan: ["Warm-up: Last Time", "Read This First: A Box With a Name", "Part 1: Build a Counter", "Part 2: Start Over With an If", "Wrap Up", "Quiz 1 (Lessons 1–4)"],
          checks: [{"label": "Check: Counter", "when": "after Question 2", "html": "<p>Each press adds 1: the value of count is <b>1, 2, 3, 4</b>, and the LEDs show the same numbers.</p><p><b>set count to 0</b> runs once, in on start. <b>change count by 1</b> runs every time you press A, so the box keeps the old number and adds 1.</p><p>If yours is different, add one sentence to Question 2 saying what you see now.</p>"}, {"label": "Check: Start over", "when": "after Question 3", "html": "<p><b>4th press:</b> 4. <b>5th press:</b> 0. <b>6th press:</b> 1.</p><p>On the 5th press, count becomes 5. The if checks <b>count = 5</b>, which is true, so it sets count back to 0 <b>before</b> show number runs. That's why you see 0, not 5.</p><p>If yours is different, add one sentence to Question 3 saying what you see now.</p>"}],
          finish: ["Warm-up: Question 1 is answered.", "Part 1: Question 2 has all four presses, and you opened the check.", "Part 2: Question 3 has your predictions and what the simulator showed, and you opened the check.", "Part 2: your share link, screenshot and the 5th press are in the table.", "Wrap Up: Question 4 uses variable and value."],
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 5,
          title: "What Can It Sense?",
          key: 'g7-u1-l5',
          status: 'ready', last: "Last time, you used a variable to remember a number. Your counter went up each time you pressed a button, and an if block started it over.",
          q: "What can the micro:bit measure?",
          about: ["The micro:bit has sensors that measure the world around it: how bright it is, how warm it is and how loud it is. Today you show each reading on the LEDs and change the room to see the numbers move."],
          review: {"big": "A sensor turns something in the real world into a number the program can use.", "words": [["sensor", "A part that measures something in the real world.", "The light sensor"], ["reading", "One number a sensor gives at one moment.", "Light level 120"], ["range", "The lowest to the highest number a sensor can give.", "Light level goes from 0 to 255"], ["unit", "What the number measures in.", "°C for temperature"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 6,
          title: "Watch the Numbers",
          key: 'g7-u1-l6',
          status: 'ready', last: "Last time, you showed light, temperature and sound readings on the LEDs. A sensor turns something in the real world into a number the program can use.",
          q: "How can we see a reading change over time?",
          about: ["One reading tells you about one moment. Many readings in a row show how something changes. Today you send readings to a live graph in MakeCode and take a reading every second."],
          review: {"big": "Taking readings at a steady interval turns single numbers into data you can graph.", "words": [["data", "A set of readings you can study.", "60 light readings, one per second"], ["graph", "A picture of data that shows how it changes.", "A line that drops when you cover the sensor"], ["sample", "One reading taken as part of a set.", "The reading at 10 seconds"], ["interval", "The time between readings.", "pause 1000 ms is a 1-second interval"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 7,
          title: "Can We Trust It?",
          key: 'g7-u1-l7',
          status: 'ready', last: "Last time, you took a reading every second and sent the readings to a live graph. Readings taken at a steady interval become data you can graph.",
          q: "How do we know if a sensor's number is right?",
          about: ["How do you know a sensor's number is right? Today you compare the micro:bit's temperature with a real thermometer and with other micro:bits. You will find out why the micro:bit usually reads a little warm."],
          review: {"big": "A reading is only useful if you know how close it is to the true value.", "words": [["accurate", "Close to the true value.", "The micro:bit says 22 °C and the thermometer says 22 °C"], ["error", "How far a reading is from the true value.", "Reads 25 °C but the room is 22 °C: an error of 3"], ["reference", "A tool you trust to give the true value.", "The classroom thermometer"], ["compare", "Look at two things to find how they are alike or different.", "Two micro:bits side by side"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 8,
          title: "Calibrate It",
          key: 'g7-u1-l8',
          status: 'ready', last: "Last time, you compared the micro:bit’s temperature with a real thermometer and with other micro:bits. You found that the micro:bit usually reads a little warm.",
          q: "How can we fix a sensor that's a little off?",
          about: ["If your micro:bit always reads 3 degrees too warm, you can fix that in code. Today you find how far off your micro:bit is and subtract that amount, then test it before and after. This lesson ends with Quiz 2."],
          review: {"big": "To calibrate a sensor, find its offset and correct for it in code.", "words": [["calibrate", "Adjust a sensor so its readings are more accurate.", "Subtract 3 from every temperature reading"], ["offset", "How much a sensor is off, every time.", "An offset of 3 °C"], ["before and after", "Testing the same thing before and after a change.", "Error was 3, now it's 0"], ["test", "Try something to see if it works the way you expect.", "Compare the calibrated reading to the thermometer"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 9,
          title: "Project: Plan an Experiment",
          key: 'g7-u1-l9',
          status: 'ready', last: "Last time, you calibrated your micro:bit. You found its offset, subtracted it in code, and tested it before and after.",
          q: "How do you ask a question a sensor can answer?",
          about: ["Now your team becomes scientists. You will choose a question about our school that a micro:bit can measure, like which room is warmest, and plan how to measure it fairly. You will also draw a flowchart of the program you'll build."],
          review: {"big": "A good experiment asks a question you can measure and changes only one thing at a time.", "words": [["experiment", "A planned test to answer a question.", "Measuring the light in four classrooms"], ["fair test", "A test where you change only one thing and keep everything else the same.", "Measure every room at the same time of day"], ["prediction", "What you think will happen, and why.", "The gym will be the loudest"], ["flowchart", "A drawing that shows the steps of a program in order.", "Start → take reading → save it → wait → repeat"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}]
        },
        {
          n: 10,
          title: "Project: Build the Logger",
          key: 'g7-u1-l10',
          status: 'ready', last: "Last class, your team planned an experiment: a question about the school a micro:bit can measure, a fair test, and a flowchart of your program.",
          q: "How can a micro:bit collect data on its own?",
          about: ["A data logger lets the micro:bit save readings by itself, even when it isn't plugged in. Today you add logging to your program, start and stop it with the buttons, and test it for two minutes to make sure the data really saved."],
          review: {"big": "A data logger saves readings with the time they were taken, so you can study them later.", "words": [["data logger", "A program that saves readings on the device.", "The micro:bit saves light readings while it sits in the hallway"], ["log", "To save a reading in a list.", "log data: temperature"], ["timestamp", "The time a reading was taken.", "Reading 21 °C at 00:30"], ["interval", "The time between readings.", "Log once every 10 seconds"]]},
          resources: [{"title": "MakeCode for micro:bit", "url": "https://makecode.microbit.org/", "text": "Where you build and test your micro:bit programs. Sign in with Clever."}],
          checklist: TROUBLESHOOT
        },
        {
          n: 11,
          title: "Project: Collect and Clean",
          key: 'g7-u1-l11',
          status: 'ready', last: "Last class, you built your data logger. It saves readings with a timestamp, and you tested it for two minutes to make sure the data really saved.",
          q: "How do you turn readings into data you can use?",
          about: ["Today your team collects real data around the school. Then you open it in Google Sheets, remove readings that are clearly wrong, and make a chart. Every team adds its data to one shared class sheet."],
          review: {"big": "Clean data is data with the clearly wrong readings removed, so the chart shows what really happened.", "words": [["outlier", "A reading that is far away from all the others.", "One reading of 80 °C in a list of 20s"], ["clean data", "Data with mistakes and clearly wrong readings removed.", "Deleting the reading taken while the micro:bit was in a hand"], ["chart", "A picture of data in Sheets, like a line or bar chart.", "A bar chart of each room's average temperature"], ["column", "A list of values going down in a spreadsheet.", "Column B holds every temperature reading"]]},
          resources: [{"title": "Google Sheets", "url": "https://sheets.google.com/", "text": "Where your team cleans and charts its data."}]
        },
        {
          n: 12,
          title: "Project: What Our Data Shows",
          key: 'g7-u1-l12',
          status: 'ready', last: "Last class, your team collected data around the school, removed the readings that were clearly wrong, and made a chart in Google Sheets.",
          q: "What can our numbers tell us, and what can't they?",
          about: ["Your team shares what you found: your question, your chart and the answer your data gives. You will explain how you made your readings accurate, and name one thing your data can't prove."],
          review: {"big": "Good scientists say what their data shows, and also what it doesn't show.", "words": [["result", "What your experiment found.", "Room 104 was 2 °C warmer than the gym"], ["evidence", "Data that supports an answer.", "The chart of each room's readings"], ["limitation", "Something your data can't tell you.", "We only measured on one day"], ["reflection", "Thinking about what went well and what you would change.", "Next time we would measure in the morning too"]]}
        }
      ]
    },
    {
      n: 2, title: 'How a Message Gets There', theme: 'blue', draft: true,
      question: 'How does a message find its way across a network?',
      blurb: 'Send messages between micro:bits by radio. Write the rules, called a protocol, for addressing a message, numbering its parts and confirming it arrived.',
      project: { key: 'g7-u2-project', title: 'Pass It On Network', status: 'soon',
        text: 'Your team writes a protocol and the class builds a network that passes messages across the room. Then you test lost and colliding messages and fix your protocol.' },
      lessons: [
        { n: 1, title: "Send a Message", key: 'g7-u2-l1', status: 'ready', q: "How can two micro:bits talk to each other?" },
        { n: 2, title: "Radio Groups", key: 'g7-u2-l2', status: 'ready', q: "How do you send a message to only your partner?" },
        { n: 3, title: "Words, Not Just Numbers", key: 'g7-u2-l3', status: 'ready', q: "How do you send a whole message by radio?" },
        { n: 4, title: "Who Is It For?", key: 'g7-u2-l4', status: 'ready', q: "How does a message know where it's going?" },
        { n: 5, title: "Did It Arrive?", key: 'g7-u2-l5', status: 'ready', q: "How does the sender know a message got there?" },
        { n: 6, title: "Messages in Pieces", key: 'g7-u2-l6', status: 'ready', q: "Why do networks split a message into numbered parts?" },
        { n: 7, title: "Project: Write a Protocol", key: 'g7-u2-l7', status: 'ready', q: "What rules does our network need?" },
        { n: 8, title: "Project: Build Your Protocol", key: 'g7-u2-l8', status: 'ready', q: "How do you turn your rules into code?" },
        { n: 9, title: "Project: Pass It On", key: 'g7-u2-l9', status: 'ready', q: "Can our class network carry a message across the room?" },
        { n: 10, title: "Lost and Crashing Messages", key: 'g7-u2-l10', status: 'ready', q: "What happens when a message is lost or two arrive at once?" },
        { n: 11, title: "Project: Fix and Share", key: 'g7-u2-l11', status: 'ready', q: "How did testing make our protocol better?" },
        { n: 12, title: "From Our Network to the Internet", key: 'g7-u2-l12', status: 'ready', q: "How is our radio network like the internet?" }
      ]
    },
    {
      n: 3, title: 'Secret Messages', theme: 'purple', draft: true,
      question: 'How can a message stay private when anyone can listen in?',
      blurb: 'Learn ciphers from the Caesar shift to the idea behind the lock icon in your browser, and how people protect their devices and accounts.',
      project: { key: 'g7-u3-project', title: 'Encrypted Messenger', status: 'soon',
        text: 'Add encryption to your Unit 2 messenger with a function that takes the key as a parameter. Then try to crack other teams’ messages in the class Cipher Challenge.' },
      lessons: [
        { n: 1, title: "Hide the Message", key: 'g7-u3-l1', status: 'ready', q: "How can you hide a message in plain sight?" },
        { n: 2, title: "Crack the Code", key: 'g7-u3-l2', status: 'ready', q: "How do people break a cipher, and when is that OK?" },
        { n: 3, title: "Better Ciphers", key: 'g7-u3-l3', status: 'ready', q: "How can a cipher be harder to crack?" },
        { n: 4, title: "Encrypt in Code", key: 'g7-u3-l4', status: 'ready', q: "How can a function use a key to scramble a message?" },
        { n: 5, title: "Locks and Keys", key: 'g7-u3-l5', status: 'ready', q: "How does the lock icon in your browser keep a message private?" },
        { n: 6, title: "Protect Your Accounts", key: 'g7-u3-l6', status: 'ready', q: "How do passwords and two-step verification keep accounts safe?" },
        { n: 7, title: "Protect Your Device", key: 'g7-u3-l7', status: 'ready', q: "How do you keep a device safe in the real world?" },
        { n: 8, title: "Project: Encrypted Messenger", key: 'g7-u3-l8', status: 'ready', q: "How do you add a secret key to your messenger?" },
        { n: 9, title: "Project: Cipher Challenge", key: 'g7-u3-l9', status: 'ready', q: "Can another team crack your messages?" },
        { n: 10, title: "Project: Messenger Showcase", key: 'g7-u3-l10', status: 'ready', q: "What made your messages hard to crack?" }
      ]
    },
    {
      n: 4, title: 'Your Digital Footprint', theme: 'orange', draft: true,
      question: 'What should be public, what should stay private, and who decides?',
      blurb: 'Look at the choices you make online: your digital footprint, privacy settings, why many apps require you to be 13, and who doesn’t have reliable internet at home.',
      project: { key: 'g7-u4-project', title: 'First Phone Guide', status: 'soon',
        text: 'Your team makes a guide for fifth graders and their families who are getting a first phone or account.' },
      lessons: [
        { n: 1, title: "Your Digital Footprint", key: 'g7-u4-l1', status: 'ready', q: "What do you leave behind every time you go online?" },
        { n: 2, title: "Public or Private?", key: 'g7-u4-l2', status: 'ready', q: "What should be public, and what should stay private?" },
        { n: 3, title: "Settings That Matter", key: 'g7-u4-l3', status: 'ready', q: "Which privacy settings should you change first?" },
        { n: 4, title: "Why 13?", key: 'g7-u4-l4', status: 'ready', q: "Why do so many apps say you have to be 13?" },
        { n: 5, title: "What Your Clicks Teach the App", key: 'g7-u4-l5', status: 'ready', q: "How does an app decide what to show you next?" },
        { n: 6, title: "Who's Left Out?", key: 'g7-u4-l6', status: 'ready', q: "What happens to people who don't have internet at home?" },
        { n: 7, title: "Project: First Phone Guide", key: 'g7-u4-l7', status: 'ready', q: "What does a fifth grader need to know before their first phone?" },
        { n: 8, title: "Project: Share the Guide", key: 'g7-u4-l8', status: 'ready', q: "How do you explain this to younger students and their families?" }
      ]
    },
    {
      n: 5, title: 'Design an App for Someone Else', theme: 'green', draft: true,
      question: 'How do you build something that works for people who aren’t like you?',
      blurb: 'Interview a real client, sketch screens on paper, build the app, check it for accessibility, watch your client use it, and make it better.',
      project: { key: 'g7-u5-project', title: 'App for a Client', status: 'soon',
        text: 'Your team builds a small app for a real client, such as a teacher, a younger student or the school office, and shows it at the end-of-year showcase.' },
      lessons: [
        { n: 1, title: "What Makes a Good App?", key: 'g7-u5-l1', status: 'ready', q: "What makes an app easy and useful for the person using it?" },
        { n: 2, title: "Meet the App Editor", key: 'g7-u5-l2', status: 'ready', q: "How do you design a screen and make it do something?" },
        { n: 3, title: "Buttons and Events", key: 'g7-u5-l3', status: 'ready', q: "How does an app respond when you tap something?" },
        { n: 4, title: "Apps That Remember", key: 'g7-u5-l4', status: 'ready', q: "How does an app keep track of information?" },
        { n: 5, title: "Apps That Decide", key: 'g7-u5-l5', status: 'ready', q: "How does an app choose what to show?" },
        { n: 6, title: "Write It Once", key: 'g7-u5-l6', status: 'ready', q: "How can a function keep an app's code short and clear?" },
        { n: 7, title: "More Than One Screen", key: 'g7-u5-l7', status: 'ready', q: "How do you move between screens in an app?" },
        { n: 8, title: "Project: Interview Your Client", key: 'g7-u5-l8', status: 'ready', q: "What does your client really need?" },
        { n: 9, title: "Project: Define the Problem", key: 'g7-u5-l9', status: 'ready', q: "What exactly should your app do, and what shouldn't it?" },
        { n: 10, title: "Project: Sketch on Paper", key: 'g7-u5-l10', status: 'ready', q: "What will each screen look like?" },
        { n: 11, title: "Project: Paper Prototype Test", key: 'g7-u5-l11', status: 'ready', q: "Does your client understand your sketches?" },
        { n: 12, title: "Project: Build the Screens", key: 'g7-u5-l12', status: 'ready', q: "How do your sketches become real screens?" },
        { n: 13, title: "Project: Make It Work", key: 'g7-u5-l13', status: 'ready', q: "How do you connect the buttons to code?" },
        { n: 14, title: "Project: Add the Logic", key: 'g7-u5-l14', status: 'ready', q: "How do variables and decisions make the app useful?" },
        { n: 15, title: "Apps for Everyone", key: 'g7-u5-l15', status: 'ready', q: "Can everyone read and use your app?" },
        { n: 16, title: "Project: Credit and Comments", key: 'g7-u5-l16', status: 'ready', q: "Who made the parts of your app, and could someone else read your code?" },
        { n: 17, title: "Project: Client Test", key: 'g7-u5-l17', status: 'ready', q: "What happens when your client uses the app?" },
        { n: 18, title: "Project: Improve From What You Saw", key: 'g7-u5-l18', status: 'ready', q: "Which changes will help your client most?" },
        { n: 19, title: "Design a Better Device", key: 'g7-u5-l19', status: 'ready', q: "How would you improve a device we use every day?" },
        { n: 20, title: "Project: Fix and Polish", key: 'g7-u5-l20', status: 'ready', q: "What will make the app feel finished?" },
        { n: 21, title: "Project: Second Client Test", key: 'g7-u5-l21', status: 'ready', q: "Did your changes work for your client?" },
        { n: 22, title: "Project: User Directions", key: 'g7-u5-l22', status: 'ready', q: "How will someone new learn to use your app?" },
        { n: 23, title: "Project: Showcase Prep", key: 'g7-u5-l23', status: 'ready', q: "How will you show your app to an audience?" },
        { n: 24, title: "Project: App Showcase", key: 'g7-u5-l24', status: 'ready', q: "What are you proud of, and what would you change?" }
      ]
    }
  ],
  grading: [
    ['Unit projects', '45%', 'Five projects, each graded with a rubric'],
    ['Activity guides', '30%', 'Your daily activity guide for each lesson'],
    ['Quizzes and checkpoints', '25%', 'Short quizzes about every five lessons, and project milestones such as plans, prototypes and user tests']
  ],
  needs: ['A class Chromebook (they stay in our room, so there’s nothing to bring)', 'Your school Google account', 'Your class Code.org account, which your teacher sets up for you', 'A willingness to try things, get them wrong and try again', 'micro:bits are provided in class and stay in the classroom.'],
  ai: 'You will not use AI chatbots in seventh grade. In Unit 4 you will look at how apps use what you do online. In eighth grade you will train an AI model yourself.'
});
