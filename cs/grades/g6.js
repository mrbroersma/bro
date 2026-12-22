// Grade 6. Loaded by index.html after course.js. Edit this file to change Grade 6.
//
// A lesson: { n, title, key, status, q, review, plan, checks, finish, resources, extra }
//   key     the registry key; the guide button opens SCRIPT_URL?a=<key>
//   status  'ready' (students run it), 'teacher' (teacher runs it) or 'soon' (not built yet)
//   q       the lesson's question
//   plan    [part, ...]: the guide's parts, in order
//   checks  [{ label, when, html }]: answers students open after trying on their own
//   finish  checklist for the end of the lesson
//   resources [{ title, url, text }]: outside websites the guide sends students to
//   review  { big, text: [paragraph, ...], words: [[word, meaning, example], ...] }: the study guide
//           at the bottom of the lesson page and on the unit page. Use the guide's Quick Review and Key Words.
//   standards ['6-8.NI.1', ...]: the Indiana standards the lesson addresses. The wording is in STANDARDS in course.js.
//   quiz    'test' for lessons after the last quiz (the review says to study it for the unit test); false for neither
//   extra   optional name of an interactive tool shown on the page (see route-activity.js)
//   blocks  [[picture, name, drawer, what it does], ...]: new MakeCode blocks, shown on the lesson page and the unit's
//           Block Guide page. picture is /img/blocks/mb-<picture>.png (General/design/makecode-blocks/render.js)
//
// A unit can have slides: the share link to its Google Slides deck (made in General/slides). Set the deck to
// "Anyone at DeMotte Christian with the link can view" so students can open it from the unit page.
// Quizzes and tests are Google Forms posted in Google Classroom, so they aren't listed here.

SITE.grades.push({
  n: 6,
  title: 'Grade 6 Computer Science',
  question: 'How do you give a computer instructions it can follow exactly?',
  intro: [
    'In sixth grade you will learn to think like a programmer: break a big problem into small steps, write instructions a computer can follow exactly, and find and fix your mistakes.',
    'You will write your first programs in Scratch, find out how a computer stores a picture using only 0s and 1s, and finish the year by designing and building your own arcade game.'
  ],
  units: [
    {
      n: 1, title: 'Digital Launch', theme: 'blue',
      question: 'How do I work smart, safe and fair on a computer?',
      blurb: 'Log in, organize your Drive, format documents, keep your accounts safe and credit the work you use.',
      slides: 'https://docs.google.com/presentation/d/1btdo5sUapJQqUIVrAS2xxazQl4chpf0qXkTZPS8WA9Q/edit?usp=sharing',
      project: { key: 'g6-u1-project', title: 'New Student Survival Guide', status: 'ready',
        text: 'Build a short guide for a student who joins our class in the middle of the year.' },
      lessons: [
        { n: 1, title: "Welcome to Computer Science", key: 'g6-u1-l1', status: 'ready',
          resources: [{"title": "Monkeytype", "url": "https://monkeytype.com", "text": "Part 3: your 60-second typing check."}],
          checks: [{"label": "Check: Computing Device or Not", "when": "after Question 2", "html": "<table><tr><th>Thing</th><th>Computing device?</th><th>Why</th></tr><tr><td>Calculator</td><td>Yes</td><td>You press keys (input). It works out the math (processing). It shows the answer (output).</td></tr><tr><td>Pencil</td><td>No</td><td>It makes marks, but it doesn’t work with information.</td></tr><tr><td>Smart watch</td><td>Yes</td><td>It senses your steps or taps (input), counts them (processing) and shows them (output).</td></tr><tr><td>Car</td><td>Yes, for most cars today</td><td>Small computers inside read the gas pedal, speed and more, then control the engine and the dashboard. If you wrote No because an old car has no computer, that reason works too.</td></tr><tr><td>Book</td><td>No</td><td>It holds information, but it doesn’t work with it.</td></tr></table>"}],
          about: ["Computer science is the study of computers and how we use them to solve problems. Today you find out what makes a machine a computing device, then decide which everyday machines are computing devices and which aren’t.", "You also learn how to get back to your own copy of your activity guide, and you take a typing check to find your starting speed and accuracy."], review: {"big": "Computer science is about how computers work and how we use them to solve problems.", "words": [["computer science", "The study of computers and how to use them to solve problems.", "Writing a program for a game"], ["computing device", "A machine that takes in information, works with it and gives something back.", "A phone, a Chromebook, a smart TV"], ["words per minute", "How many words you type in one minute. WPM for short.", "25 WPM"], ["accuracy", "How many of the keys you pressed were correct, as a percent.", "94% accuracy"]], "text": ["<b>Computer science</b> is the study of computers and how we use them to solve problems. A <b>computing device</b> takes in information, works with it and gives something back. A phone and a Chromebook are computing devices. A light switch isn’t, because it doesn’t work with information.", "Your activity guide lives in Google Drive, and the guide button on the lesson page always opens <b>your same copy</b>. You also took a typing check. Typing is measured in <b>words per minute</b> (speed) and <b>accuracy</b> (how many keys were right)."]}, q: "What is computer science, anyway?" },
        { n: 2, title: "Lock It Down", key: 'g6-u1-l2', status: 'ready',
          standards: ["6-8.NI.1", "6-8.IC.1"],
          resources: [{"title": "Interland", "url": "https://beinternetawesome.withgoogle.com/interland", "text": "Part 1: play Tower of Treasure."}],
          checks: [{"label": "Check: Physical or Cyber", "when": "after Question 4", "html": "<table><tr><th>Action</th><th>Kind</th></tr><tr><td>Lock your screen (Search + L) when you walk away</td><td>Cyber: it protects what is in your account.</td></tr><tr><td>Keep food and drinks away from your Chromebook</td><td>Physical: it protects the device.</td></tr><tr><td>Use a passphrase</td><td>Cyber: it keeps other people out of your account.</td></tr><tr><td>Carry your Chromebook with two hands, lid closed</td><td>Physical: it keeps the device from breaking.</td></tr><tr><td>Don’t click links in emails from strangers</td><td>Cyber: a bad link can trick you into giving away your password.</td></tr></table>"}],
          last: "Last time, you learned that computer science is about using computers to solve problems, and that a computing device takes in information, works with it and gives something back. You also found your typing speed and accuracy.", about: ["A computer can try millions of password guesses a second, so a short password can be guessed fast. Today you learn why a long passphrase of random words is stronger and easier to remember.", "You also sort tips into two kinds of security, go over the school’s acceptable use rules and start your New Student Survival Guide."], review: {"big": "Keep the device safe and the account safe. Both matter.", "words": [["password", "A secret word or code that proves an account is yours.", "Tr8!kz (short and hard to remember)"], ["passphrase", "A password made of several random words.", "purple tacos dance quietly"], ["physical security", "Protecting the device itself from being lost, broken or taken.", "Putting your Chromebook back in its spot"], ["cybersecurity", "Protecting the information on a device or account.", "Locking your screen when you walk away"], ["acceptable use", "The rules for how you may use the school’s technology.", "Only use your own account"]], "text": ["A <b>password</b> proves that an account is yours. A long <b>passphrase</b> of four or more random words is stronger and easier to remember than a short, tricky password. Don’t share it, and don’t use the same one everywhere.", "<b>Physical security</b> protects the device itself, like putting your Chromebook back in its spot. <b>Cybersecurity</b> protects the information on it, like locking your screen when you walk away. The school’s <b>acceptable use</b> rules keep everyone safe, and breaking them has consequences."]}, q: "How do I keep my account and my Chromebook safe?" },
        { n: 3, title: "A Place for Everything", key: 'g6-u1-l3', status: 'ready',
          resources: [{"title": "Google Drive", "url": "https://drive.google.com", "text": "Parts 2 and 3: make your folders and search for a file."}],
          checks: [{"label": "Check: Better File Names", "when": "after Question 2", "html": "<p>Yours can be a little different. A good name tells the class, the unit and what the file is.</p><table><tr><th>What the file is</th><th>One good name</th></tr><tr><td>CS Unit 1 practice Doc about passwords</td><td>CS U1 Password Practice</td></tr><tr><td>Picture of your Unit 1 typing score</td><td>CS U1 Typing Score</td></tr><tr><td>Your Unit 2 flowchart for CS</td><td>CS U2 Flowchart</td></tr></table>"}],
          last: "Last time, you learned that a long passphrase is stronger than a short, tricky password, and that you need both physical security and cybersecurity. You also started your Survival Guide.", about: ["Google Drive can hold thousands of files. If they are all named “Untitled document,” you will never find the one you need.", "Today you practice good file names, build a 6th Grade CS folder with a Unit 1 folder inside it and use Drive search to find a lost file. Then you add directions for a new student to your Survival Guide."], review: {"big": "A good name and a good folder mean you never lose a file.", "words": [["file", "One saved piece of work, like a Doc or a picture.", "Your Lesson 1 guide"], ["folder", "A place that holds files that belong together.", "A “Unit 1” folder"], ["file name", "The words you give a file so you can tell what it is.", "CS U1 Typing Goals"], ["search", "Finding a file by typing words from its name or inside it.", "Typing “typing” in the Drive search bar"]], "text": ["A <b>file</b> is one saved piece of work. A good <b>file name</b> tells the class, the unit and what the file is for, like “CS U1 Typing Goals.” A <b>folder</b> holds files that belong together, like a drawer in a desk.", "If a file is lost, use Drive <b>search</b>: type a word from its name. A good file name is what makes search work."]}, q: "Where did my file go?" },
        { n: 4, title: "Make It Readable", key: 'g6-u1-l4', status: 'ready', last: "Last time, you gave files good names, built folders for your CS work and used Drive search to find a lost file. You added those directions to your Survival Guide.", about: ["A wall of text is hard to read. Today you learn how formatting helps a reader find what they need fast.", "You practice keyboard shortcuts, then turn your plain-text Survival Guide into one with a title, headings, lists and a table."], review: {"big": "Formatting helps a reader find what they need fast.", "words": [["format", "How text looks and is arranged: size, bold, lists, headings.", "Making a title big and bold"], ["heading", "A short title at the start of a section.", "“Section 2 — Organizing Your Drive”"], ["table", "Rows and columns that hold information in boxes.", "The Key Words table on this page"], ["keyboard shortcut", "Keys pressed together to do a job fast.", "Ctrl + Z to undo"]], "text": ["To <b>format</b> a document means to choose how the text looks and how it is arranged. <b>Headings</b> split a document into sections a reader can jump to, and lists and <b>tables</b> make steps and facts easy to scan.", "A <b>keyboard shortcut</b> is a set of keys you press together to do a job fast: Ctrl + C copies, Ctrl + V pastes and Ctrl + Z undoes."]}, q: "What makes a document easy to read?" },
        { n: 5, title: "Show, Don't Tell", key: 'g6-u1-l5', status: 'ready',
          quiz: 'test',
          resources: [{"title": "Google Drive", "url": "https://drive.google.com", "text": "Parts 1 and 2: the page you take screenshots of."}],
          last: "Last time, you formatted your Survival Guide with a title, headings, lists and a table so a reader can find things fast. You also practiced keyboard shortcuts like Ctrl + Z to undo.", about: ["Sometimes a picture explains a step better than words. Today you take screenshots on your Chromebook, then size, crop and caption them in Google Docs.", "Then you add labeled screenshots to your Survival Guide so a new student can see exactly where to click."], review: {"big": "A labeled screenshot shows exactly where to click.", "words": [["screenshot", "A picture of what is on your screen.", "A picture of the Drive “+ New” button"], ["crop", "Cut off the parts of a picture you don’t need.", "Cutting a full-screen picture down to one button"], ["label", "A few bold words above a picture that say what to look for.", "“Click the + New button”"], ["caption", "A sentence under a picture that explains it.", "“Step 2: Click + New, then New folder.”"]], "text": ["A <b>screenshot</b> is a picture of what is on your screen. On a Chromebook, press <b>Ctrl + Shift + Show windows</b>. To <b>crop</b> a picture means to cut off the parts you don’t need.", "A <b>label</b> is a few bold words above the picture that say what to look for. A <b>caption</b> is a sentence under the picture that explains it."]}, q: "How can a picture explain a step better than words?" },
        { n: 6, title: "Whose Is It?", key: 'g6-u1-l6', status: 'ready',
          standards: ["6-8.PA.3", "6-8.IC.1"],
          quiz: 'test',
          resources: [{"title": "Google Images", "url": "https://images.google.com", "text": "Part 2: find a Creative Commons picture."}, {"title": "Creative Commons licenses", "url": "https://creativecommons.org/cc-licenses/", "text": "Done Early: find what NC and ND mean."}],
          checks: [{"label": "Check: Allowed or Not", "when": "after Question 3", "html": "<table><tr><th>Situation</th><th>OK?</th><th>Why</th></tr><tr><td>Jon copies a news photo with no credit</td><td>No</td><td>The photo is copyrighted. He needs permission, and he gave no credit.</td></tr><tr><td>Kai uses a CC BY picture and credits it</td><td>Yes</td><td>CC BY lets him use it if he gives credit, and he did.</td></tr><tr><td>Ella uses a picture she took of her dog</td><td>Yes</td><td>She took it, so she owns it.</td></tr><tr><td>Max pastes a cartoon character and credits “Google”</td><td>No</td><td>The character is copyrighted, and Google didn’t make it.</td></tr></table><p><b>Question 3:</b> Google only helps you find pictures. A good credit names the person who made the picture and the website it’s on.</p>"}],
          last: "Last time, you took screenshots, cropped them and added captions. You put labeled pictures in your Survival Guide.", about: ["When someone makes a picture, they own it. Today you learn which pictures you may use and how to give credit for them.", "You decide which uses are allowed, find a Creative Commons picture with a Google Images filter and credit it in your Survival Guide."], review: {"big": "Just because you can find it doesn’t mean you can use it.", "words": [["copyright", "A law that says the creator owns their work.", "A photographer owns the photos they take"], ["Creative Commons", "Licenses that let others use work if they follow the rules.", "CC BY: use it, but give credit"], ["public domain", "Work that no one owns anymore, so anyone can use it.", "Very old paintings"], ["attribution", "Credit that says who made something and where it came from.", "“Photo by Ana Ruiz, Flickr, CC BY”"], ["plagiarism", "Using someone’s work and acting like it’s yours.", "Pasting a picture with no credit"]], "text": ["<b>Copyright</b> means the creator owns their work, and others need permission to use it. <b>Creative Commons</b> pictures come with permission, as long as you follow the rules, like giving credit. <b>Public domain</b> pictures are free for anyone.", "<b>Attribution</b> means giving credit: who made it, where you found it and its license. Using someone’s work and acting like it’s yours is <b>plagiarism</b>."]}, q: "Can I use any picture I find online?" },
        { n: 7, title: "Fix It Yourself", key: 'g6-u1-l7', status: 'ready',
          standards: ["6-8.CD.2"],
          quiz: 'test',
          checks: [{"label": "Check: What to Try First", "when": "after Question 3", "html": "<p>Your answers can be different. Check that your first try is the easier one.</p><table><tr><th>Problem</th><th>Try first</th><th>Try next</th></tr><tr><td>A website just shows a spinning circle</td><td>Check that Wi-Fi is on, then reload the page (Ctrl + R).</td><td>Close the tab and open it again, then restart the Chromebook.</td></tr><tr><td>Your Survival Guide says “View only”</td><td>Check that you’re signed in to your own school account.</td><td>Open the guide again with the button on the Unit 1 page. If it still says “View only,” tell your teacher.</td></tr><tr><td>The keyboard types the wrong letters</td><td>Check that Caps Lock is off, and that the keyboard language by the clock is US.</td><td>Restart the Chromebook.</td></tr></table>"}],
          last: "Last time, you learned that copyright means the creator owns their work. You found a Creative Commons picture and gave it attribution in your Survival Guide.", about: ["“It’s broken” doesn’t help anyone fix a problem. Today you learn to describe a problem clearly: what you did, what you expected and what happened instead.", "Then you use a checklist to decide what to try first and write your own fix-it checklist for your Survival Guide."], review: {"big": "Describe the problem, then try the easiest fixes first.", "words": [["troubleshoot", "Find and fix a problem, one step at a time.", "Checking the Wi-Fi when a page won’t load"], ["symptom", "What you see that tells you something is wrong.", "“The screen is black”"], ["checklist", "A list of things to try, in order.", "1. Is it charged? 2. Is it on?"], ["restart", "Turn a device all the way off, then back on.", "Holding the power button, then pressing it again"]], "text": ["To <b>troubleshoot</b> is to find and fix a problem step by step. Start with a good description: what you did, what you expected, and what happened instead (the <b>symptom</b>).", "A troubleshooting <b>checklist</b> starts with the easiest and most likely fixes, like checking cables or doing a <b>restart</b>. Don’t start with something big, like resetting the whole Chromebook."]}, q: "What should I try before I raise my hand?" },
        { n: 8, title: "Survival Guide Showcase", key: 'g6-u1-l8', status: 'ready',
          standards: ["6-8.CD.2", "6-8.NI.1", "6-8.PA.3", "6-8.IC.1"],
          quiz: 'test',
          resources: [{"title": "Monkeytype", "url": "https://monkeytype.com", "text": "Part 3: take the typing check again."}],
          last: "Last time, you learned to describe a problem by its symptom and troubleshoot with a checklist, easiest fixes first. You added a fix-it checklist to your Survival Guide.", about: ["Today is the Survival Guide showcase. You use a checklist to finish your guide, then share it with a partner and review each other’s work.", "At the end, you retake the typing check from Lesson 1 to see how much you have improved."], review: {"big": "Work smart, safe and fair.", "words": [["passphrase", "A password made of several random words.", "purple tacos dance quietly"], ["cybersecurity", "Protecting the information on a device or account.", "Locking your screen when you walk away"], ["file name", "The words you give a file so you can tell what it is.", "CS U1 Typing Goals"], ["heading", "A short title at the start of a section.", "“Section 2 — Organizing Your Drive”"], ["attribution", "Credit that says who made something and where it came from.", "“Photo by Ana Ruiz, Flickr, CC BY”"], ["troubleshoot", "Find and fix a problem, one step at a time.", "Checking the Wi-Fi when a page won’t load"]], "text": ["Your Survival Guide shows a new student how to work smart, safe and fair. <b>Safe:</b> use a long passphrase, protect your device (physical security) and your information (cybersecurity), and follow the acceptable use rules. <b>Smart:</b> name files well, use folders and search, and format documents with headings, lists and tables.", "<b>Fair:</b> use pictures you have permission for and give attribution. <b>Fix it:</b> describe the symptom, then troubleshoot with a checklist, easiest fixes first."]}, q: "What does a new student need to know first?" }
      ]
    },
    {
      n: 2, title: 'Algorithms and Flowcharts', theme: 'green',
      slides: 'https://docs.google.com/presentation/d/1c3PanLol5Xm4mqmHqbnoFLKXsj6-TRTz8r9DdbUcbk4/edit?usp=sharing',
      question: 'How do you give instructions a computer can follow exactly?',
      blurb: 'Write commands for a partner who plays a robot, draw decisions as flowcharts, and test every path.',
      project: { key: 'g6-u2-project', title: 'Help Desk Flowchart', status: 'ready',
        text: 'Three class meetings. Pick a common Chromebook problem and draw a troubleshooting flowchart that walks a stuck classmate to a fix. Day 1: plan and draw. Day 2: a classmate tests every path, and you fix what didn’t work. Day 3: showcase.' },
      lessons: [
        {
          n: 1, title: 'Program Your Partner', key: 'g6-u2-l1', status: 'ready', last: "Last unit, you built a New Student Survival Guide that shows how to work safe, smart and fair, and you reviewed a classmate’s guide.", about: ["A computer can’t guess what you mean. Today you write algorithms, lists of commands like RIGHT and UP, to move a robot across a grid without hitting the blocked squares.", "When a route doesn’t work, you find the bug, fix it and test the route again."], extra: 'route',
          standards: ["6-8.DI.1", "6-8.PA.2"],
          resources: [{ title: 'Blockly Games: Maze', url: 'https://blockly.games/maze', text: 'Done Early: snap blocks together to move through a maze. Try levels 1 to 3.' }],
          q: 'How do you write instructions a robot can follow exactly?',
          review: {
            big: "A computer does exactly what you say, in the order you say it.",
            text: [
              "A computer, or a robot, can’t guess what you mean. You wrote an <b>algorithm</b>, a list of <b>commands</b> like RIGHT and UP, to move a robot across a grid without hitting the blocked squares. Each command is one exact step, and the <b>sequence</b> matters: the same commands in a different order can send the robot somewhere else.",
              "When a route didn’t work, you <b>debugged</b> it: you found the command that caused the problem, fixed it and tested the route again. Programmers do this all the time. A <b>bug</b> isn’t a failure. It’s just the next thing to fix."
            ],
            words: [
              ["algorithm", "A set of steps for doing a task.", "A recipe, or a route for the robot"],
              ["command", "One instruction the robot can follow.", "RIGHT moves the robot one square to the right"],
              ["sequence", "The order of the steps.", "RIGHT then UP can take a different path from UP then RIGHT"],
              ["bug", "A mistake that causes an unexpected result.", "A command that sends the robot into a blocked square"],
              ["debugging", "Finding the cause of a bug, fixing it and testing again.", "Swapping two commands, then running the route again"]
            ]
          },
          plan: ['Warm-up: Go to the Door', 'Read This First: Commands and Order', 'Part 1: Write and Test a Route', 'Part 2: Find the Bug', 'Part 3: Turn the Corner', 'Wrap Up'],
          checks: [{
            label: 'Check: Test Your Directions', when: 'after Question 3',
            html: '<p>Command 2, UP, tries to move from B5 onto the blocked square B4. Swap commands 2 and 3.</p><p>The fixed route is <b>RIGHT, RIGHT, UP, RIGHT, RIGHT, UP, UP</b>. It avoids B4 and ends at E2.</p>'
          }],
          finish: [
            'Warm-up: Question 1 has a more precise instruction.',
            'Part 1: Question 2 has your commands, where your partner said the robot stopped, and the website message.',
            'Part 2: Question 3 has both website messages and the two steps you swapped, and you opened the check.',
            'Part 3: Question 4 has your Practice 1 commands and the final website message.',
            'Wrap Up: Question 5 uses a square from the grid.'
          ]
        },
        {
          n: 2, title: 'Draw the Decision', key: 'g6-u2-l2', status: 'ready', last: "Last time, you wrote an algorithm of commands to move a robot across a grid. You learned that the sequence matters, and you debugged routes that didn’t work.",
          standards: ["6-8.DI.1", "6-8.DI.4"],
          q: 'How can a diagram show a choice in an algorithm?',
          about: [
            "Real algorithms often have to choose. Today you draw a flowchart for picking a recess activity, with a yes-or-no question that sends the reader down one of two paths.",
            "Then your partner traces both paths to make sure each one reaches the end."
          ],
          checklist: {"title": "Part 1: Drawing steps", "intro": "The drawing window covers your guide. Keep this page open in another tab and switch back here for each step. When you click Save and close, your guide comes back.", "steps": ["Add Start and End. Click the Shape tool, then Shapes → Oval. Drag on the canvas to draw an oval. Double-click inside it and type Start. Add another oval labeled End near the bottom.", "Add the decision and two activities. Choose Shape → Shapes → Diamond and place it below Start. Type Is it raining? Add two rectangles below the diamond, side by side. Type your rainy-day activity in one and your dry-day activity in the other.", "Connect the shapes. Open the menu next to the Line tool and choose Arrow. Drag from Start to the diamond, from the diamond to each activity, and from each activity to End.", "Label the branches. Click the Text box tool and draw a small box beside each arrow leaving the diamond. Type Yes beside the arrow to your rainy-day activity and No beside the other one.", "Save it. Click Save and close. Your drawing appears in the box. To change it later, click the drawing, then Edit."], "start": 2},
          review: {
            big: "A flowchart shows every path an algorithm can take.",
            text: [
              "You drew a <b>flowchart</b>, a diagram that shows the steps of an algorithm with shapes and arrows. Ovals mark Start and End, rectangles are steps, and a diamond is a <b>decision</b>: a yes-or-no question like “Is it raining?”",
              "A decision splits the path into two <b>branches</b>, one labeled Yes and one labeled No. The question it checks is a <b>condition</b>, and it is either true or false. You <b>traced</b> both paths to make sure every one reaches End."
            ],
            words: [
              ["flowchart", "A diagram that uses shapes and arrows to show the steps of an algorithm.", "A diagram for choosing a recess activity"],
              ["decision", "A yes-or-no question that decides what happens next. Drawn as a diamond.", "“Is it raining?”"],
              ["branch", "A path that leaves a decision. Each one is labeled Yes or No.", "The Yes arrow leads to “Play board games”"],
              ["condition", "The thing a decision checks. It is either true or false.", "“It is raining” is true or false today"],
              ["trace", "Follow the arrows one step at a time to see where a path leads.", "Start → Is it raining? → No → Play soccer → End"]
            ]
          },
          plan: ['Warm-up: Rainy Day, Dry Day', 'Read This First: Shapes With Jobs', 'Part 1: Draw the Recess Decision', 'Part 2: Test Both Paths', 'Wrap Up'],
          checks: [{
            label: 'Check: Decision Paths', when: 'after Question 3',
            html: '<p>A working recess flowchart has:</p><ul><li>An oval <b>Start</b> at the top and an oval <b>End</b> at the bottom.</li><li>A diamond with the question <b>Is it raining?</b></li><li><b>Two arrows</b> leaving the diamond, one labeled <b>Yes</b> and one labeled <b>No</b>.</li><li>A rectangle activity on each path, and an arrow from each activity to End.</li></ul><p>Trace it: Start → Is it raining? → <b>Yes</b> → your rainy-day activity → End. Then Start → Is it raining? → <b>No</b> → your dry-day activity → End. If either trace gets stuck or has to guess which way to go, something is missing.</p>'
          }],
          finish: [
            'Warm-up: Question 1 has a rainy-day and a dry-day activity.',
            'Part 1: Question 2 has your flowchart with Start, End, a diamond and two labeled paths.',
            'Part 2: Question 3 shows where each test ended up and what you changed, and you opened the check.',
            'Wrap Up: Question 4 uses one path from your flowchart.'
          ]
        },
        {
          n: 3, title: 'Break It Down', key: 'g6-u2-l3', status: 'ready', last: "Last time, you drew a flowchart with a decision, a yes-or-no question that splits the path into two branches. You traced both paths to make sure each one reached End.", about: ["Some jobs are too big to do in one step. Today you decompose a big job, planning a game afternoon, into smaller subtasks.", "Then you put the subtasks in order and break one into steps so precise that someone could do it without asking a question."],
          standards: ["6-8.DI.1"],
          resources: [{ title: 'Google Slides', url: 'https://slides.google.com', text: 'Part 3: your partner follows your steps to make the welcome sign.' }],
          q: 'How do you solve a problem that’s too big to solve at once?',
          review: {
            big: "Big problems are small problems stacked together.",
            text: [
              "You <b>decomposed</b> a big job, planning a game afternoon, into smaller <b>subtasks</b>. Each subtask is small enough to plan, do and check on its own, and each one is made of <b>steps</b>.",
              "Some subtasks have to happen in a certain <b>order</b>, and others can happen in any order. Programmers decompose every big program, so when something breaks, they only have to fix one small part."
            ],
            words: [
              ["decompose", "Break a big problem into smaller parts.", "Splitting “clean my room” into bed, floor, desk and closet"],
              ["subtask", "One of the smaller parts of a big task.", "“Make the bed”"],
              ["step", "One action inside a subtask.", "“Pull the blanket up to the pillow”"],
              ["order", "Which subtasks must come before others.", "You buy the supplies before you decorate"]
            ]
          },
          plan: ['Warm-up: A Big Job', 'Read This First: One Piece at a Time', 'Part 1: Break Down the Game Afternoon', 'Part 2: Put It in Order', 'Part 3: Precise Steps', 'Wrap Up'],
          checks: [{
            label: 'Check: Order Matters', when: 'after Questions 3 and 4',
            html: '<p>Your list can be different. Here is one plan that works:</p><table><tr><th>Order</th><th>Subtask</th><th>Has to happen after…</th></tr><tr><td>1</td><td>Pick a date and get permission</td><td>Nothing. It comes first.</td></tr><tr><td>2</td><td>Choose the games</td><td>1</td></tr><tr><td>3</td><td>Make a list of supplies</td><td>2</td></tr><tr><td>4</td><td>Gather the supplies</td><td>3</td></tr><tr><td>5</td><td>Make a welcome sign</td><td>1 (any time before the event)</td></tr><tr><td>6</td><td>Set up the gym</td><td>4</td></tr><tr><td>7</td><td>Run the games</td><td>6</td></tr><tr><td>8</td><td>Clean up</td><td>7</td></tr></table><p><b>Order matters</b> when one subtask needs something another one makes: you can’t gather supplies until you know which games you’re playing. <b>Order doesn’t matter</b> when two subtasks don’t depend on each other: the welcome sign can be made before or after the supplies are gathered.</p>'
          }],
          finish: [
            'Warm-up: Question 1 names a big job and its smaller jobs.',
            'Part 1: Question 2 lists at least 6 subtasks.',
            'Part 2: Question 3 puts them in order, Question 4 explains when order matters, and you opened the check.',
            'Part 3: Question 5 has your sign steps, and Question 6 explains one fix.',
            'Wrap Up: Question 7 uses the game afternoon.'
          ]
        },
        {
          n: 4, title: 'Say It Again', key: 'g6-u2-l4', status: 'ready', last: "Last time, you decomposed a big job into subtasks and steps, and you figured out which subtasks had to come first.", about: ["Some algorithms repeat the same steps many times. Today you learn to find the pattern and write it once as a loop, like REPEAT 3 [RIGHT UP].", "You loop a staircase route in Test Your Route, then use loops in Blockly Games Maze."], extra: 'loops',
          standards: ["6-8.DI.1", "6-8.DI.4"],
          resources: [{ title: 'Blockly Games: Maze', url: 'https://blockly.games/maze', text: 'Part 3: solve levels 1 to 5. Use repeat until from level 3 on.' }],
          q: 'How can a short set of instructions do a lot of work?',
          review: {
            big: "When steps repeat, use a loop.",
            text: [
              "You learned to spot a <b>pattern</b>, a group of steps that shows up again and again, and replace it with a <b>loop</b>. REPEAT 4 RIGHT does the same thing as RIGHT RIGHT RIGHT RIGHT, and REPEAT 3 [RIGHT UP] repeats the whole group in the brackets.",
              "Loops make an algorithm shorter and more <b>efficient</b> to write. If the repeating part has a bug, you fix it in one place. You used loops in the route tester and in Blockly Games Maze."
            ],
            words: [
              ["loop", "Instructions that repeat a set of steps.", "REPEAT 4 RIGHT"],
              ["repeat", "Do the same steps again. The number says how many times.", "REPEAT 3 [RIGHT UP] moves right, up three times"],
              ["pattern", "A group of steps that shows up again and again.", "In RIGHT UP RIGHT UP RIGHT UP, the pattern is RIGHT UP"],
              ["efficient", "Doing the job with less work or fewer instructions.", "A 1-line loop instead of 8 commands"]
            ]
          },
          plan: ['Warm-up: Twenty Jumping Jacks', 'Read This First: Loops', 'Part 1: Spot the Pattern', 'Part 2: Loop the Staircase', 'Part 3: Loops in a Real Game', 'Wrap Up'],
          checks: [{
            label: 'Check: Spot the Pattern', when: 'after Question 2',
            html: '<table><tr><th>Route</th><th>Pattern</th><th>Loop</th></tr><tr><td>A</td><td>DOWN</td><td><b>REPEAT 3 DOWN</b></td></tr><tr><td>B</td><td>UP RIGHT</td><td><b>REPEAT 4 [UP RIGHT]</b></td></tr><tr><td>C</td><td>RIGHT RIGHT DOWN</td><td><b>REPEAT 3 [RIGHT RIGHT DOWN]</b></td></tr><tr><td>D</td><td>LEFT UP UP</td><td><b>REPEAT 2 [LEFT UP UP]</b></td></tr></table><p>To check a loop, count the moves: the number of moves in the pattern times the repeat number should equal the number of moves in the long route. Route C has 3 moves in the pattern, repeated 3 times: 9 moves.</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 has a pattern and a loop for all four routes, and you opened the check.',
            'Part 2: Question 3 has both versions of the Staircase route and the website message.',
            'Part 3: Question 4 has your highest Blockly Maze level and a screenshot of your level 5 blocks.',
            'Wrap Up: Question 5 compares fixing a loop with fixing the long version.'
          ]
        },
        {
          n: 5, title: 'Plan Like a Programmer', key: 'g6-u2-l5', status: 'ready', last: "Last time, you found the pattern in a route and wrote it as a loop, like REPEAT 3 [RIGHT UP], so the algorithm was shorter and easier to fix.", about: ["Before programmers write real code, they often plan in pseudocode: plain words plus a few keywords like REPEAT and IF … ELSE.", "Today you trace a ticket booth algorithm with different inputs, write pseudocode for packing a backpack and use decision blocks in Blockly Games Maze."],
          standards: ["6-8.DI.4"],
          resources: [{ title: 'Blockly Games: Maze', url: 'https://blockly.games/maze', text: 'Part 3: levels 6 to 9 add if and if-else decisions. Level 10 is the challenge.' }],
          q: 'How do programmers plan before they code?',
          review: {
            big: "Pseudocode is a plan for a program, written in plain words.",
            text: [
              "You wrote <b>pseudocode</b>: a plan for a program in plain words and a few keywords. It isn’t a real programming language, so anyone can read it, but it can show everything you’ve learned so far: steps in a sequence, loops (REPEAT) and decisions (IF … ELSE).",
              "An algorithm takes an <b>input</b>, like a person’s age, and gives an <b>output</b>, like a ticket price. To <b>trace</b> pseudocode, pick an input and follow it one line at a time to see what comes out."
            ],
            words: [
              ["pseudocode", "A plan for a program written in plain words and a few keywords.", "IF it is raining THEN take an umbrella"],
              ["input", "Information that goes into an algorithm.", "A person’s age"],
              ["output", "What an algorithm gives back or shows.", "“Ticket: $3”"],
              ["trace", "Follow an algorithm one line at a time with a sample input.", "Age 8 → under 12? Yes → “Ticket: $3”"]
            ]
          },
          plan: ['Warm-up: What Goes In, What Comes Out', 'Read This First: Pseudocode', 'Part 1: Trace the Ticket Booth', 'Part 2: Pack the Backpack', 'Part 3: Decisions in a Real Game', 'Wrap Up'],
          checks: [{
            label: 'Check: Ticket Booth', when: 'after Question 2',
            html: '<table><tr><th>Age</th><th>Under 12?</th><th>Output</th></tr><tr><td>8</td><td>Yes</td><td>Ticket: $3</td></tr><tr><td>12</td><td><b>No</b></td><td><b>Ticket: $5</b></td></tr><tr><td>30</td><td>No</td><td>Ticket: $5</td></tr></table><p>Age 12 is the tricky one. 12 is not <i>under</i> 12, so the ELSE path runs. A computer follows the words exactly. If the theater wanted 12-year-olds to pay $3, the pseudocode would need to say “12 or under.” Inputs right at the edge are great test cases.</p>'
          }, {
            label: 'Check: Backpack Pseudocode', when: 'after Question 3',
            html: '<p>Yours can use different words. It should have the same parts in the same order:</p><pre style="background:#f5f6f8;padding:12px;border-radius:8px;white-space:pre-wrap">check the planner\nREPEAT 3 TIMES\n    put the next homework folder in the bag\nEND REPEAT\nIF it is a gym day THEN\n    pack the gym shoes\nELSE\n    skip the gym shoes\nEND IF\nzip the bag</pre><p>The loop is the folders (3 times). The decision is “Is it a gym day?” Zipping the bag is outside both, so it happens once, at the end.</p>'
          }],
          finish: [
            'Warm-up: Question 1 names an input, an output and a decision.',
            'Part 1: Question 2 has all three outputs, checked.',
            'Part 2: Question 3 has backpack pseudocode with a REPEAT and an IF … ELSE, checked.',
            'Part 3: Question 4 has your highest Blockly Maze level, a screenshot and the same solution as pseudocode. Question 5 explains what your partner found.',
            'Wrap Up: Question 6 uses something from today.'
          ]
        },
        {
          n: 6, title: 'More Than One Choice', key: 'g6-u2-l6', status: 'ready', last: "Last time, you wrote pseudocode with loops (REPEAT) and decisions (IF … ELSE), and you traced it with different inputs to see what came out.", about: ["Most real algorithms ask more than one question. Today you trace an alarm clock flowchart with several decisions in a row and see why the order of the questions matters.", "Then you draw your own flowchart with at least two decisions and three endings, and write a test case for every ending."],
          standards: ["6-8.DI.4", "6-8.PA.2"],
          checklist: {"title": "Part 2: Drawing steps", "intro": "The drawing window covers your guide. Keep this page open in another tab and switch back here for each step. When you click Save and close, your guide comes back.", "steps": ["Add Start. Click the Shape tool, then Shapes → Oval. Drag near the top to draw an oval. Double-click inside it and type Start.", "Add your decisions. Choose Shape → Shapes → Diamond. Draw one diamond for each yes-or-no question, in the order from your plan. You need at least two.", "Add a rectangle for any step that happens along the way.", "Add your endings. Draw an oval for each place a path stops. Type End and what happens, like End: Sleep in. You need at least three.", "Connect the shapes. Open the menu next to the Line tool and choose Arrow. Draw an arrow from each shape to the one that comes next.", "Label the branches. Click the Text box tool and draw a small box beside each arrow leaving a diamond. Type Yes or No.", "Save it. Click Save and close. Your drawing appears in the box. To change it later, click the drawing, then Edit."]},
          q: 'What happens when an algorithm has to make several decisions?',
          review: {
            big: "Every decision needs a path for each answer, and every ending needs a test.",
            text: [
              "Your flowcharts had more than one decision. When the answer to one decision is No, the arrow can lead to the next decision instead of an ending, so each answer sends you down its own <b>path</b> to an <b>ending</b>. Every diamond needs two labeled arrows, Yes and No, or the algorithm gets stuck with nowhere to go.",
              "The order of the decisions matters: the first Yes wins, so a question further down may never get asked. That’s how the alarm clock missed early practice on a late-start day. To be sure a flowchart works, write a <b>test case</b> for every ending: a made-up situation and the <b>outcome</b> you expect."
            ],
            words: [
              ["path", "The route from Start to one ending, following one answer at each decision.", "Start → School day? Yes → Late start? Yes → 7:30 alarm"],
              ["ending", "An oval where a path stops. A flowchart can have several.", "End: Sleep in"],
              ["outcome", "What happens at the end of a path.", "The alarm is set for 6:00"],
              ["test case", "A made-up situation you run through an algorithm, with the ending you expect.", "“It’s Saturday.” Expected: Sleep in"]
            ]
          },
          plan: ['Warm-up: Questions in a Row', 'Read This First: Decisions in a Row', 'Part 1: Trace the Alarm Clock', 'Part 2: Draw Your Own', 'Part 3: Test Every Ending', 'Wrap Up'],
          checks: [{
            label: 'Check: Alarm Clock', when: 'after Questions 2 and 3',
            html: '<table><tr><th>Test case</th><th>Path</th><th>Ending</th></tr><tr><td>A normal Tuesday, no practice</td><td>A: Yes, B: No, C: No</td><td>End 4: Alarm at 6:45</td></tr><tr><td>Wednesday, late start, no practice</td><td>A: Yes, B: Yes</td><td>End 2: Alarm at 7:30</td></tr><tr><td>Monday, early practice</td><td>A: Yes, B: No, C: Yes</td><td>End 3: Alarm at 6:00</td></tr><tr><td>Thursday, late start <b>and</b> early practice</td><td>A: Yes, B: <b>Yes</b></td><td><b>End 2: Alarm at 7:30</b></td></tr></table><p><b>Question 3:</b> Thursday is a bug. The flowchart asks about late start first, and the first Yes wins, so it never asks about practice and the student oversleeps. One fix: ask <b>Do I have early practice?</b> before <b>Is it a late-start day?</b> Another: add a practice question on the late-start path too. Either works if every test case now gives the right time.</p>'
          }, {
            label: 'Check: Every Ending', when: 'after Question 5',
            html: '<p>Everyone’s flowchart is different, so check yours against this list:</p><ul><li>At least <b>two diamonds</b> and at least <b>three ending ovals</b>.</li><li>Every diamond has <b>two arrows</b>, labeled <b>Yes</b> and <b>No</b>.</li><li>Count your endings, then count your test cases. They should be <b>the same number</b>, one test for every ending.</li><li>Every test has an expected ending and where your partner actually ended. If any test didn’t match, you fixed the drawing and tested that ending again.</li></ul><p>Example for a coat flowchart with four endings: “It’s raining” → raincoat. “It’s 30°F and dry” → winter coat. “It’s 50°F and dry” → hoodie. “It’s 75°F and dry” → no coat.</p>'
          }],
          finish: [
            'Warm-up: Question 1 lists your questions in order.',
            'Part 1: Question 2 has the path and ending for all four test cases. Question 3 explains the Thursday problem and a fix, and you opened the check.',
            'Part 2: Question 4 has your flowchart with at least two decisions, three endings and every arrow labeled.',
            'Part 3: Question 5 has a test case for every ending, traced by your partner, and you opened the check.',
            'Wrap Up: Question 6 uses your own flowchart.'
          ]
        },
        {
          n: 7, title: "Trace and Debug", key: 'g6-u2-l7', status: 'ready', last: "Last time, you drew a flowchart with several decisions and wrote a test case for every ending. You saw that the first Yes wins, so the order of the decisions matters.", about: ["A computer follows a flowchart exactly, even when it seems silly. Today you hunt for three kinds of bugs by tracing flowcharts with test cases.", "Then you plant a bug in your Lesson 6 flowchart, trade with your partner and debug each other’s work."],
          standards: ["6-8.DI.4", "6-8.PA.2"],
          checklist: {"title": "Part 2: Plant a bug", "intro": "The drawing window covers your guide. Keep this page open in another tab so you can see the steps.", "steps": ["Open your Lesson 6 guide in a new tab. Click your flowchart once and press Ctrl + C.", "Come back to your Lesson 7 guide. Click in the green box under Question 4 and press Ctrl + V.", "Click the pasted flowchart, then click Edit. Plant one bug. Dead end: delete an ending oval. Unlabeled branch: delete a Yes or No label. Infinite loop: point a No arrow back to the same diamond.", "Click Save and close. Don’t tell your partner which bug you planted."]},
          q: "How do you find the mistake in someone else's algorithm?",
          review: {
            big: "Trace it exactly, compare what you expected with what happened, then fix and test again.",
            text: [
              "To find a bug, trace the flowchart with a test case and follow every arrow exactly as drawn. Write the <b>expected result</b> (what should happen) and the <b>actual result</b> (what really happens). If they don’t match, there’s a bug.",
              "Three common flowchart bugs: a <b>dead end</b> (a path that never reaches an ending), an unlabeled branch (you can’t tell which arrow is Yes), and an <b>infinite loop</b> (a path that repeats forever because nothing changes). After a fix, run the same test case again."
            ],
            words: [
              ["dead end", "A path that stops before it reaches an ending.", "“Go to C,” but there is no C"],
              ["infinite loop", "A loop that never stops, because nothing changes each time around.", "Asking “Is it full?” over and over without adding water"],
              ["expected result", "What should happen when you run a test case.", "Expected: Buy hot lunch"],
              ["actual result", "What really happens when you follow the algorithm exactly.", "Actual: Stuck at C"]
            ]
          },
          plan: ["Warm-up: Directions That Didn’t Work", "Read This First: Three Kinds of Bugs", "Part 1: Bug Hunt", "Part 2: Plant a Bug", "Part 3: Debug Your Partner’s Flowchart", "Wrap Up"],
          checks: [{
            label: "Check: Bug Hunt", when: "after Questions 2 and 3",
            html: "<table><tr><th>Flowchart</th><th>Expected</th><th>Actual</th><th>Bug</th></tr><tr><td>1. No lunch, no money</td><td>Some way to get lunch, like asking the office</td><td>Stuck: “Go to C,” but there is no C</td><td><b>Dead end</b></td></tr><tr><td>2. 10°F outside</td><td>Indoor recess</td><td>Can’t tell which arrow to follow</td><td><b>Unlabeled branch</b></td></tr><tr><td>3. Empty bottle</td><td>Fill it, then put the cap on</td><td>Asks “Is the bottle full?” forever</td><td><b>Infinite loop</b></td></tr></table><p><b>Fixes (Question 3):</b> 1) Add C, or an ending such as “End 3: Ask the office for a lunch.” 2) Label Arrow 1 <b>Yes</b> and Arrow 2 <b>No</b>. 3) On the No path, add a step that changes something, such as “Press the button for 3 seconds,” before going back to A.</p>"
          }, {
            label: "Check: Debugging Steps", when: "after Question 7",
            html: "<p>Check your debugging against this list:</p><ul><li>You wrote a test case for <b>every ending</b> of your partner’s flowchart.</li><li>For each test you wrote the expected result <b>and</b> the actual result from tracing it exactly.</li><li>A test that didn’t match pointed you to the bug, and you named it: dead end, unlabeled branch or infinite loop.</li><li>Your partner fixed the bug and ran the failed test again, and it matched.</li></ul>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has expected, actual and the kind of bug for all three flowcharts. Question 3 has a fix for each, and you opened the check.",
            "Part 2: Question 4 has your flowchart with one planted bug. Question 5 says what you planted.",
            "Part 3: Question 6 has at least three test cases for your partner’s flowchart. Question 7 is answered, and your own flowchart is fixed.",
            "Wrap Up: Question 8 uses expected and actual."
          ]
        },
        {
          n: 8, title: "Algorithms All Around", key: 'g6-u2-l8', status: 'ready', last: "Last time, you traced flowcharts with test cases and compared the expected result with the actual result. You found dead ends, unlabeled branches and infinite loops.", about: ["A vending machine isn’t smart. It follows an algorithm someone wrote. Today you take everyday machines apart into inputs, decisions and outputs.", "Then you draw the algorithm for one system, like an automatic door or a microwave, and look for edge cases it still has to handle."],
          standards: ["6-8.DI.1", "6-8.DI.4"],
          checklist: {"title": "Part 2: Drawing steps", "intro": "The drawing window covers your guide. Keep this page open in another tab and switch back here for each step. When you click Save and close, your guide comes back.", "steps": ["Add Start. Click the Shape tool, then Shapes → Oval. Drag near the top to draw an oval. Double-click inside it and type Start.", "Add your decisions. Choose Shape → Shapes → Diamond. Draw one diamond for each yes-or-no question your system has to answer. You need at least two.", "Add a rectangle for each thing the system does, like Drop the snack.", "Add your endings. Draw an oval for each place a path stops. Type End and what happens, like End: Snack drops.", "Connect the shapes. Open the menu next to the Line tool and choose Arrow. Draw an arrow from each shape to the one that comes next.", "Label the branches. Click the Text box tool and draw a small box beside each arrow leaving a diamond. Type Yes or No.", "Save it. Click Save and close. Your drawing appears in the box. To change it later, click the drawing, then Edit."]},
          q: "Where are algorithms hiding in the world around me?",
          review: {
            big: "Every machine that “decides” is following an algorithm someone wrote.",
            text: [
              "A <b>system</b> is a set of parts that work together, like a traffic light or a vending machine. Systems take <b>inputs</b>, make decisions, and produce <b>outputs</b>.",
              "An <b>edge case</b> is an unusual situation, like pressing a button before paying. A person can figure out what to do, but a computer only handles the cases someone planned for. That’s why programmers ask “What if…?” and test edge cases."
            ],
            words: [
              ["system", "A set of parts that work together to do a job.", "A traffic light"],
              ["input", "Information that goes into a system.", "A coin, a button press, a car driving up"],
              ["output", "What comes out of a system or what it does.", "A snack drops, the light turns green"],
              ["edge case", "An unusual situation the algorithm still has to handle.", "Pressing B4 when B4 is sold out"]
            ]
          },
          plan: ["Warm-up: Machines That Decide", "Read This First: Inputs, Decisions, Outputs", "Part 1: Take It Apart", "Part 2: Draw a System", "Part 3: Edge Cases", "Wrap Up"],
          checks: [{
            label: "Check: Take It Apart", when: "after Question 2",
            html: "<p>Your words can be different. Check that they mean the same thing.</p><table><tr><th>System</th><th>Inputs</th><th>Decisions</th><th>Outputs</th></tr><tr><td>Automatic door</td><td>A motion sensor sees a person</td><td>Is someone in front of the door? Is someone still in the doorway?</td><td>The door opens, waits, then closes</td></tr><tr><td>Crosswalk button</td><td>The button press · a timer</td><td>Was the button pressed? Is it time for the walk signal?</td><td>The WALK sign and countdown · the traffic light turns red</td></tr><tr><td>Microwave</td><td>The time you type · Start · the door sensor</td><td>Is the door closed? Has the time run out?</td><td>It heats · the countdown shows · it beeps and stops</td></tr></table>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has inputs, decisions and outputs for all three systems, and you opened the check.",
            "Part 2: Question 3 has your flowchart with at least two decisions and every arrow labeled.",
            "Part 3: Question 4 has three edge cases, and your flowchart handles all three.",
            "Wrap Up: Question 5 uses one of your edge cases."
          ]
        },
        {
          n: 9, title: "Troubleshoot Like a Tech", key: 'g6-u2-l9', status: 'ready', last: "Last time, you broke systems like a vending machine into inputs, decisions and outputs, and you found edge cases that an algorithm still has to handle.", about: ["When something stops working, help desk techs don’t guess. Today you learn to tell a symptom from its cause and use a decision tree to find the problem.", "Then you build a small decision tree for “No sound from a video” and play help desk with your partner."],
          standards: ["6-8.CD.2"],
          quiz: 'test',
          q: "How do tech support people find the problem so fast?",
          review: {
            big: "Start with the symptom. Ask yes-or-no questions until you find the cause.",
            text: [
              "A <b>help desk</b> is the team people call when their technology isn’t working. The <b>symptom</b> is what you see (“no sound”). The <b>cause</b> is why it happens (“the volume is muted”). One symptom can have many causes.",
              "A <b>decision tree</b> is a flowchart of yes-or-no questions. Each answer rules out some causes until one is left. Techs put the easiest and most likely checks first, so most problems are fixed in the first question or two."
            ],
            words: [
              ["help desk", "The people who help others fix technology problems.", "The school’s tech office"],
              ["symptom", "What you notice that tells you something is wrong.", "“The video has no sound”"],
              ["cause", "The reason the problem is happening.", "The Chromebook is muted"],
              ["decision tree", "A flowchart of yes-or-no questions that leads to the cause of a problem.", "Is it muted? → Are headphones plugged in? → …"]
            ]
          },
          plan: ["Warm-up: Call the Help Desk", "Read This First: Symptom, Then Cause", "Part 1: Symptom or Cause?", "Part 2: Use a Decision Tree", "Part 3: Build a Tree and Play Help Desk", "Wrap Up"],
          checks: [{
            label: "Check: Help Desk Tickets", when: "after Questions 2 to 4",
            html: "<p><b>Question 2:</b> Battery at 0%: cause. “View only”: symptom. Shared with Viewer access: cause. Wrong letters: symptom. Keyboard language changed: cause.</p><table><tr><th>Ticket</th><th>Path</th><th>Fix</th></tr><tr><td>Google works, goggle.cmo doesn’t</td><td>A: Yes, B: Yes, C: No</td><td>End 4: Fix the spelling</td></tr><tr><td>Nothing loads, not even Google</td><td>A: Yes, B: No</td><td>End 2: Restart the Chromebook</td></tr><tr><td>Other sites work, spelled right</td><td>A: Yes, B: Yes, C: Yes</td><td>End 3: The site may be blocked. Tell the teacher.</td></tr></table><p><b>Question 4:</b> Wi-Fi comes first because it’s quick to check and a very likely cause. If there’s no Wi-Fi, nothing loads, so checking the spelling would be a waste of time.</p>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has Symptom or Cause for every statement.",
            "Part 2: Question 3 has the path and fix for all three tickets. Question 4 is answered, and you opened the check.",
            "Part 3: Question 5 has four questions in order. Question 6 is answered after playing help desk.",
            "Wrap Up: Question 7 uses all three words."
          ]
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 10, title: "Project Day 1: Plan Your Flowchart", key: 'g6-u2-project', status: 'ready', last: "Last time, you used a decision tree of yes-or-no questions to get from a symptom to its cause, with the easiest and most likely checks first.", review: {"big": "A good troubleshooting flowchart checks the easiest, most likely causes first.", "words": [["troubleshoot", "Find and fix a problem step by step.", "Checking the volume, then the headphones, then the app"], ["help desk", "The people who help others fix tech problems.", "The school’s tech support"], ["symptom", "What you notice is wrong.", "“A video plays, but there’s no sound.”"], ["cause", "The reason a problem is happening.", "The volume is muted"]], "text": ["A <b>symptom</b> is what you notice is wrong. A <b>cause</b> is the reason it’s happening, and one symptom can have several causes. You picked a Chromebook problem and listed its causes.", "Each check in your flowchart is a yes-or-no question in a <b>diamond</b>, with a Yes path and a No path that are both labeled. Put the checks in order: easiest and most likely first. Don’t ask someone to restart before you’ve asked if it’s plugged in."]}, button: 'Open my project guide',
          standards: ["6-8.DI.1", "6-8.DI.4", "6-8.CD.2"],
          quiz: 'test',
          checklist: {"title": "Part 3: Drawing steps", "intro": "The drawing window covers your guide. Keep this page open in another tab and switch back here for each step. When you click Save and close, your guide comes back.", "start": 2, "steps": ["Start. Click the Shape tool, then Shapes → Oval. Draw an oval at the top. Type the symptom, for example Start: No sound.", "Checks. Choose Shape → Shapes → Diamond. Add a diamond for each check, in your order from Question 3, going down the page.", "Fixes. Beside each diamond, add a rectangle with the fix. Connect it with an arrow from the diamond.", "Endings. After each fix, add an oval: End: Fixed! At the bottom, after your last check, add an oval: End: Ask your teacher or tech help.", "Arrows and labels. Use the Arrow tool (the menu next to Line) to connect every shape. Use a Text box to label every arrow out of a diamond Yes or No.", "Save it. Click Save and close. To change it later, click the drawing, then Edit."]},
          q: "What would a stuck classmate need to check first?",
          about: ["Today you start the Help Desk Flowchart project. It uses one project guide for all three days, the same one you open from the Unit 2 page.", "Day 1: work through Parts 1 to 3. Pick a Chromebook problem, list its causes, put the checks in order and draw your flowchart."],
          finish: ["Day 1: Question 1 names your problem and symptom. Question 2 lists at least four causes, with a check and a fix for each. Question 3 puts the checks in order.", "Day 1: Question 4 has your flowchart, and it passes every Check Yourself item."]
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 11, title: "Project Day 2: Test Every Path", key: 'g6-u2-project', status: 'ready', last: "Last class, you picked a Chromebook problem, listed its causes, put the checks in order and drew your flowchart.", review: {"big": "A good troubleshooting flowchart checks the easiest, most likely causes first.", "words": [["troubleshoot", "Find and fix a problem step by step.", "Checking the volume, then the headphones, then the app"], ["symptom", "What you notice is wrong.", "“A video plays, but there’s no sound.”"], ["cause", "The reason a problem is happening.", "The volume is muted"], ["test case", "A made-up situation you run through an algorithm, with the result you expect.", "Pretend: the volume is muted. Expected: “Turn the volume up.”"]], "text": ["A <b>test case</b> is one made-up situation you run through the flowchart, with an <b>expected result</b>. You wrote one for every ending, so every path gets tested.", "A classmate traced your flowchart while you traced theirs. When something didn’t work, you fixed the flowchart and ran the same test case again. Every diamond needs a labeled Yes path and No path, so no path is a dead end."]}, button: 'Open my project guide',
          standards: ["6-8.CD.2", "6-8.PA.2"],
          quiz: 'test',
          q: "Does every path lead to a fix?",
          about: ["Open the same Help Desk Flowchart project guide you used on Day 1. Your work is still there.", "Day 2: work through Parts 4 to 6. Write a test case for every ending, have a classmate test your flowchart while you test theirs, then fix and retest."],
          finish: ["Day 2: Question 5 has a test case for every ending. Question 6 has the results for every test and your tester’s name.", "Day 2: Questions 7 and 8 explain a change you made and how it retested."]
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 12, title: "Project Day 3: Help Desk Showcase", key: 'g6-u2-project', status: 'ready', last: "Last class, you wrote a test case for every ending, had a classmate test your flowchart, then fixed it and retested.", review: {"big": "A good troubleshooting flowchart checks the easiest, most likely causes first.", "words": [["troubleshoot", "Find and fix a problem step by step.", "Checking the volume, then the headphones, then the app"], ["help desk", "The people who help others fix tech problems.", "The school’s tech support"], ["symptom", "What you notice is wrong.", "“A video plays, but there’s no sound.”"], ["cause", "The reason a problem is happening.", "The volume is muted"], ["test case", "A made-up situation you run through an algorithm, with the result you expect.", "Pretend: the volume is muted. Expected: “Turn the volume up.”"]], "text": ["Your flowchart is a plan to <b>troubleshoot</b> one problem. It starts with the <b>symptom</b> and checks the possible <b>causes</b> one at a time, easiest and most likely first. Each check is a yes-or-no question in a diamond with labeled Yes and No paths.", "In the showcase, classmates tried to fix your problem using only your flowchart, the way a <b>help desk</b> tech would. Because you wrote a <b>test case</b> for every ending, you already knew each path led somewhere useful."]}, button: 'Open my project guide',
          standards: ["6-8.DI.1", "6-8.DI.4", "6-8.CD.2", "6-8.PA.2"],
          quiz: 'test',
          q: "Can someone fix the problem using only my flowchart?",
          about: ["Open the same Help Desk Flowchart project guide one more time.", "Day 3: Part 7 is the showcase. Classmates try to fix your problem using only your flowchart. Then finish the Wrap Up and check your work against the rubric at the end of the guide."],
          finish: ["Day 3: Question 9 has feedback from at least two visitors. Questions 10 and 11 are answered.", "Every item in Before You Finish is checked, and you used the rubric to check your project."]
        }
      ]
    },
    {
      n: 3, title: 'Coding Stories in Scratch', theme: 'orange',
      question: 'How do events, loops and decisions bring a program to life?',
      blurb: 'Make characters respond to clicks and keys, repeat actions with loops, make choices with if/else and keep track of things with variables.',
      project: { key: 'g6-u3-project', title: 'Interactive Story', status: 'soon',
        text: 'Build a choose-your-path story in Scratch for a younger student, then watch a reader try it.' },
      lessons: [
        { n: 1, title: "Meet Scratch", key: 'g6-u3-l1', status: 'soon', q: "How does a computer know what to do, and when?" },
        { n: 2, title: "Read Before You Run", key: 'g6-u3-l2', status: 'soon', q: "Can you tell what a program will do before you run it?" },
        { n: 3, title: "Make It Move", key: 'g6-u3-l3', status: 'soon', q: "How does a program respond to what I do?" },
        { n: 4, title: "Take Turns Talking", key: 'g6-u3-l4', status: 'soon', q: "How do two characters take turns in a story?" },
        { n: 5, title: "Loops", key: 'g6-u3-l5', status: 'soon', q: "How can a few blocks make something happen many times?" },
        { n: 6, title: "Decisions", key: 'g6-u3-l6', status: 'soon', q: "How does a program choose what happens next?" },
        { n: 7, title: "Variables", key: 'g6-u3-l7', status: 'soon', q: "How does a program remember something?" },
        { n: 8, title: "Debug It", key: 'g6-u3-l8', status: 'soon', q: "Why doesn't my program do what I told it to?" },
        { n: 9, title: "Remix and Credit", key: 'g6-u3-l9', status: 'soon', q: "How do programmers build on each other's work?" },
        { n: 10, title: "Project: Plan a Story for a Younger Reader", key: 'g6-u3-l10', status: 'soon', q: "What makes a story fun for a second grader?" },
        { n: 11, title: "Project: Build Scenes and Choices", key: 'g6-u3-l11', status: 'soon', q: "How do I turn my storyboard into code?" },
        { n: 12, title: "Project: Comments and Clean Code", key: 'g6-u3-l12', status: 'soon', q: "Could someone else understand my code?" },
        { n: 13, title: "Project: Reader Test", key: 'g6-u3-l13', status: 'soon', q: "What happens when a real reader tries my story?" },
        { n: 14, title: "Project: Story Showcase", key: 'g6-u3-l14', status: 'soon', q: "What am I proud of, and what would I change?" }
      ]
    },
    {
      n: 4, title: 'Pixels, Color and Binary', theme: 'purple',
      question: 'How does a computer turn 0s and 1s into a picture?',
      blurb: 'Find out how a screen builds a picture from pixels, and how a computer stores each color as a number.',
      project: { key: 'g6-u4-project', title: 'Sprite Studio', status: 'soon',
        text: 'Design a set of pixel sprites with a color key. They become the characters in your Unit 5 game.' },
      lessons: [
        { n: 1, title: "Zoom In", key: 'g6-u4-l1', status: 'soon', q: "What is a digital picture made of?" },
        { n: 2, title: "Ones and Zeros", key: 'g6-u4-l2', status: 'soon', q: "How can a computer store anything with only two symbols?" },
        { n: 3, title: "Black and White in Binary", key: 'g6-u4-l3', status: 'soon', q: "How can 0s and 1s draw a picture?" },
        { n: 4, title: "More Colors, More Bits", key: 'g6-u4-l4', status: 'soon', q: "How many bits does it take to show a color?" },
        { n: 5, title: "Mixing Light", key: 'g6-u4-l5', status: 'soon', q: "How can red, green and blue make every color on a screen?" },
        { n: 6, title: "Color Codes", key: 'g6-u4-l6', status: 'soon', q: "What does #FF0000 mean?" },
        { n: 7, title: "How Computers See", key: 'g6-u4-l7', status: 'soon', q: "If a picture is just numbers, how can a computer recognize what's in it?" },
        { n: 8, title: "Project: Design Your Sprites", key: 'g6-u4-l8', status: 'soon', q: "What do my game characters need to look like?" },
        { n: 9, title: "Project: Encode and Rebuild", key: 'g6-u4-l9', status: 'soon', q: "Could someone rebuild my sprite from numbers alone?" },
        { n: 10, title: "Project: Sprite Studio Showcase", key: 'g6-u4-l10', status: 'soon', q: "How does the computer store my sprite?" }
      ]
    },
    {
      n: 5, title: 'Game Design in MakeCode Arcade', theme: 'red',
      question: 'What makes a game fun, fair and free of bugs?',
      blurb: 'Design and build your own game, write test cases, have classmates playtest it and fix what they find. The year ends with Arcade Day.',
      project: { key: 'g6-u5-project', title: 'Arcade Game', status: 'soon',
        text: 'A game with controls, a score, a way to win or lose, a restart and a credits screen.' },
      lessons: [
        { n: 1, title: "What Makes a Game Fun?", key: 'g6-u5-l1', status: 'soon', q: "Why do some games keep you playing while others get boring?" },
        { n: 2, title: "Meet MakeCode Arcade", key: 'g6-u5-l2', status: 'soon', q: "How do I make a sprite move with the controller?" },
        { n: 3, title: "When Sprites Touch", key: 'g6-u5-l3', status: 'soon', q: "How does a game know two things touched?" },
        { n: 4, title: "Keeping Score", key: 'g6-u5-l4', status: 'soon', q: "How does a game keep score?" },
        { n: 5, title: "Surprise!", key: 'g6-u5-l5', status: 'soon', q: "How do games stay surprising?" },
        { n: 6, title: "Win, Lose and Game Over", key: 'g6-u5-l6', status: 'soon', q: "How does a game know when it's over?" },
        { n: 7, title: "Project: Pitch Your Game", key: 'g6-u5-l7', status: 'soon', q: "What's my game, and what makes it fun?" },
        { n: 8, title: "Project: Build the Core Loop", key: 'g6-u5-l8', status: 'soon', q: "What's the smallest version of my game that works?" },
        { n: 9, title: "Worlds Bigger Than the Screen", key: 'g6-u5-l9', status: 'soon', q: "How do games build a world to explore?" },
        { n: 10, title: "Chasers and Projectiles", key: 'g6-u5-l10', status: 'soon', q: "How do enemies chase you and objects fly?" },
        { n: 11, title: "Project: Add the Challenge", key: 'g6-u5-l11', status: 'soon', q: "How do I make my game hard, but not too hard?" },
        { n: 12, title: "Tell the Player", key: 'g6-u5-l12', status: 'soon', q: "How does a game tell the player what just happened?" },
        { n: 13, title: "Test Like a Pro", key: 'g6-u5-l13', status: 'soon', q: "How do game testers find bugs on purpose?" },
        { n: 14, title: "Project: Bug Hunt", key: 'g6-u5-l14', status: 'soon', q: "What's broken, and how do I prove it's fixed?" },
        { n: 15, title: "Games for Everyone", key: 'g6-u5-l15', status: 'soon', q: "Who might have trouble playing my game?" },
        { n: 16, title: "Project: Playtest Day", key: 'g6-u5-l16', status: 'soon', q: "What do players do in my game?" },
        { n: 17, title: "Project: Improve From Feedback", key: 'g6-u5-l17', status: 'soon', q: "Which changes will make the biggest difference?" },
        { n: 18, title: "Comments and Credits", key: 'g6-u5-l18', status: 'soon', q: "Could another programmer understand and trust my game?" },
        { n: 19, title: "Project: Polish", key: 'g6-u5-l19', status: 'soon', q: "What will make my game feel finished?" },
        { n: 20, title: "Project: Final Test Pass", key: 'g6-u5-l20', status: 'soon', q: "Does everything still work?" },
        { n: 21, title: "Project: Final Playtest", key: 'g6-u5-l21', status: 'soon', q: "Is my game ready for Arcade Day?" },
        { n: 22, title: "Project: Turn In and Reflect", key: 'g6-u5-l22', status: 'soon', q: "How have I grown as a programmer this year?" }
      ]
    }
  ],
  grading: [
    ['Unit projects', '45%', 'Five projects, each graded with a rubric'],
    ['Activity guides', '30%', 'Your daily activity guide for each lesson'],
    ['Quizzes and checkpoints', '25%', 'Short quizzes about every five lessons, and project milestones such as plans and playtests']
  ],
  needs: ['A class Chromebook (they stay in our room, so there’s nothing to bring)', 'Your school Google account', 'Your class Scratch account, which your teacher sets up for you', 'A willingness to try things, get them wrong and try again'],
  ai: 'You will not use AI chatbots in sixth grade. You will learn how computers follow instructions exactly and how they store pictures as numbers. That is the starting point for understanding how AI works.'
});
