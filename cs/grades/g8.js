// Grade 8. Loaded by index.html after course.js. Edit this file to change Grade 8.
// Lesson fields are described at the top of grades/g6.js.
// Units 2–4 lesson titles (2026-12-13) are DRAFT titles for the course map, not yet approved. Units 2 and 3 will be
// adapted from Code.org lessons, so their titles may change. Unit 4 includes the scope check's privacy and security steps.

// Gemini Gems students use (setup and instructions: the "Grade 8 Gems" Doc in the 8th Grade folder).
// Paste each Gem's share link here. A Gem with no link is left off the lesson pages.
const GEMS = {
  codeCoach: 'https://gemini.google.com/gem/1CmchnOaaaxyI_02aLLqc-FaThxbaoseF?usp=sharing'   // Code Coach: Unit 1 hints and quizzes
};
const CODE_COACH = { title: 'Code Coach (Gemini Gem)', url: GEMS.codeCoach, text: 'Hints and practice. It won’t write your code for you.' };

SITE.grades.push({
  n: 8,
  title: 'Grade 8 Computer Science',
  question: 'Can we build something that solves a real problem at our school?',
  intro: [
    'Eighth grade puts it all together. You will write programs that use functions and loops inside loops, train a machine learning model and build it into an app, connect apps to a micro:bit, and spend the last third of the semester building a working device that solves a real problem at our school.',
    'You will use micro:bits, MakeCode and Code.org, and you will take a first look at typed code, which gets you ready for Python in CFDA.'
  ],
  units: [
    {
      n: 1, title: 'Code Studio', theme: 'blue',
      slides: 'https://docs.google.com/presentation/d/12zTZXG3A9MM6_LsjzBwiSIG-6QNHKyexQEbO0B6CySs/edit?usp=sharing',
      question: 'How do programmers avoid writing the same code twice?',
      blurb: 'Draw patterns and animations on the micro:bit with loops inside loops, conditions that check more than one thing, and functions that take parameters. Then build a function library another team can use.',
      project: { key: 'g8-u1-project', title: 'Function Library', status: 'ready',
        text: 'Five class meetings (Lessons 9 to 12 and 14). Your pair plans, builds, tests and comments a small library of micro:bit functions, then builds a new program with another pair’s library and gives them credit. One of you makes the copy and shares it. Due Fri Jan 29.' },
      lessons: [
        {
          n: 1, title: 'Hello, micro:bit', key: 'g8-u1-l1', status: 'ready', standards: ['6-8.PA.1', '6-8.CD.1'], about: ["Today you meet the micro:bit, a small computer with 25 LEDs, two buttons and sensors. You program it in MakeCode and test your code on the simulator before you download it to your real micro:bit.", "Every LED has an address, a pair of numbers (x, y). You will use those addresses to turn lights on and off, then make the buttons do something."],
          q: 'How does a micro:bit know which light to turn on?',
          blocks: [
            ['on-start', 'on start', 'Basic', 'Runs the blocks inside it one time, when the micro:bit turns on.'],
            ['show-icon', 'show icon', 'Basic', 'Shows a picture you pick from the list, like a heart or a smiley.'],
            ['show-leds', 'show leds', 'Basic', 'Shows your own picture. Click the squares to turn LEDs on or off.'],
            ['plot', 'plot x [ ] y [ ]', 'Led', 'Turns on one LED at (x, y). x goes across, y goes down.'],
            ['unplot', 'unplot x [ ] y [ ]', 'Led', 'Turns off one LED at (x, y).'],
            ['on-button', 'on button [A] pressed', 'Input', 'Runs the blocks inside it every time the button is pressed. Click A to pick B or A+B.']
          ],
          review: {
            big: "Every LED has an address: (x, y).",
            text: [
              "You met the micro:bit and MakeCode. The micro:bit has 25 <b>LEDs</b> in a 5 by 5 grid, and every LED has a <b>coordinate</b> (x, y). x counts across from 0 on the left to 4 on the right. y counts <b>down</b> from 0 at the top to 4 at the bottom, the opposite of a math graph. So (0, 0) is the top-left corner and (4, 4) is the bottom-right.",
              "You also programmed the buttons. Pressing a button is an <b>input</b>, lighting LEDs is an <b>output</b>, and “on button A pressed” is an <b>event</b>: the code inside it runs every time that event happens."
            ],
            words: [
              ["coordinate", "A pair of numbers (x, y) that gives the position of one LED.", "(4, 0) is the top-right LED"],
              ["LED", "A tiny light. The micro:bit has 25 of them.", "plot x 2 y 2 turns on the center LED"],
              ["input", "Information that goes into a device.", "Pressing button A"],
              ["output", "What a device does or shows.", "A heart on the LEDs"],
              ["event", "Something that happens that a program can respond to.", "on button A pressed"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Sign in with Clever. Every Part: build and test your program in the simulator, then download it to your micro:bit.' }, CODE_COACH],
          plan: ['Warm-up: Millions of Lights', 'Read This First: Addresses for Lights', 'Part 1: Meet MakeCode', 'Part 2: Plot by Address', 'Part 3: Buttons', 'Wrap Up'],
          checks: [{
            label: 'Check: Plot by Address', when: 'after Question 4',
            html: '<p>(0, 0), (4, 0), (0, 4), (4, 4) and (2, 2) light <b>the four corners and the center</b>, like the five on a die.</p><p>One smiley that works: eyes at <b>(1, 1)</b> and <b>(3, 1)</b>, mouth at <b>(0, 3), (1, 4), (2, 4), (3, 4), (4, 3)</b>. Yours can be different. Check that y gets bigger as you go <b>down</b>: the mouth has bigger y values than the eyes.</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 explains what changed and why. Question 3 says whether the real micro:bit matched.',
            'Part 2: Question 4 has your prediction, the result and your smiley coordinates, and you opened the check. Question 5 has your Code Coach quiz score.',
            'Part 3: Question 6 has your share link, a screenshot and what happened on the real micro:bit.',
            'Wrap Up: Question 7 names an input, an output and an event.'
          ]
        },
        {
          n: 2, title: 'Loops Inside Loops', key: 'g8-u1-l2', status: 'ready', standards: ['6-8.PA.1', '6-8.PA.2'], last: "Last time, you met the micro:bit and MakeCode. You learned that every LED has a coordinate (x, y), and you used button events to light LEDs.", about: ["Lighting all 25 LEDs one at a time would take 25 plot blocks. A loop can do it with one.", "Today you use a loop to light a whole row, then put a loop inside another loop to cover the whole grid. You will also trace your code and check it in Debug mode."],
          q: 'How can two loops work together to cover a whole grid?',
          blocks: [
            ['for-index', 'for [index] from 0 to [4]', 'Loops', 'Repeats the blocks inside it. index counts 0, 1, 2, 3, 4. Put a loop inside another loop to cover a grid.'],
            ['pause', 'pause (ms) [100]', 'Basic', 'Waits before the next block. 1000 ms is 1 second.']
          ],
          review: {
            big: "A loop repeats. A loop inside a loop can cover a whole grid.",
            text: [
              "A <b>loop</b> repeats the blocks inside it. <b>for index from 0 to 4</b> repeats 5 times. <b>index</b> is a <b>variable</b>, a name for a number that changes: it is 0 the first time, then 1, 2, 3 and 4. Putting index in a plot block, like plot x [index] y [0], lights a whole row with one block.",
              "A <b>nested loop</b> is a loop inside another loop. The inner loop counts all the way from 0 to 4 before the outer loop goes up by 1, like a clock's minute hand going all the way around before the hour hand moves. An outer loop for y and an inner loop for x light all 25 LEDs. A <b>trace</b> is a table that shows what the code does, one row each time it repeats.",
              "To check a trace, use MakeCode's <b>Debug mode</b>. Click the bug button under the simulator, then click <b>Step</b>. The program runs one block at a time, the next block gets a yellow outline, and the Variables list shows what each variable is right now."
            ],
            words: [
              ["loop", "Blocks that repeat.", "for index from 0 to 4 repeats 5 times"],
              ["variable", "A name for a number that can change.", "index is 0, then 1, then 2…"],
              ["nested loop", "A loop inside another loop.", "a for x loop inside a for y loop"],
              ["trace", "A table that shows what code does, one row each time it repeats.", "1st time: index = 0, LED (0, 0)"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Parts 1 to 3: build your loops and watch the order the LEDs light on your micro:bit.' }, { title: 'How to Trace Code (slides)', url: 'https://docs.google.com/presentation/d/1G1_PQAa7ke2XoSc4yf39sLA8XARC6IwZmV-Oi_byWG4/edit?usp=sharing', text: 'New to tracing? Look through these before Question 2.' }, CODE_COACH],
          plan: ['Warm-up: 25 Squares', 'Read This First: What Is a Loop?', 'Part 1: One Loop', 'Part 2: A Loop Inside a Loop', 'Part 3: Change the Size', 'Wrap Up'],
          checks: [{
            label: 'Check: Nested Order', when: 'after Question 4',
            html: '<table><tr><th>Order</th><th>y</th><th>x</th><th>LED</th></tr><tr><td>1st</td><td>0</td><td>0</td><td>(0, 0)</td></tr><tr><td>2nd</td><td>0</td><td>1</td><td>(1, 0)</td></tr><tr><td>3rd</td><td>0</td><td>2</td><td>(2, 0)</td></tr><tr><td>4th</td><td>0</td><td>3</td><td>(3, 0)</td></tr><tr><td>5th</td><td>0</td><td>4</td><td>(4, 0)</td></tr><tr><td>6th</td><td>1</td><td>0</td><td>(0, 1)</td></tr><tr><td>7th</td><td>1</td><td>1</td><td>(1, 1)</td></tr></table><p>y stays 0 while x counts 0 to 4. That lights the top row, left to right. Then y goes up to 1, and x starts over at 0. So the LEDs light <b>row by row</b>, like reading a page.</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 has your trace. Question 3 says what shape the LEDs made.',
            'Part 2: Question 4 has your trace, and you opened the check. Question 5 says if your trace matched.',
            'Part 3: Question 6 has what lit up, your share link and your screenshot.',
            'Wrap Up: Question 7 uses the words outer loop and inner loop.'
          ]
        },
        {
          n: 3, title: 'Two Conditions at Once', key: 'g8-u1-l3', status: 'ready', standards: ['6-8.PA.1'], last: "Last time, you used a loop to repeat blocks and a nested loop to light all 25 LEDs. You also traced your code to see what it did each time it repeated.", about: ["What if you only want some of the LEDs to light? You need a condition, a question that is either true or false.", "Today you put an if block inside your nested loop so only some LEDs light. Then you join two conditions with or and and."],
          q: 'How can a program check more than one thing before it acts?',
          blocks: [
            ['if-then', 'if [true] then', 'Logic', 'Runs the blocks inside it only when the condition is true.'],
            ['compare', '[0] = [0]', 'Logic', 'A condition: asks if two numbers are equal. Drag a variable into one side. Click = to pick < or >.'],
            ['or-and', '[ ] or [ ]', 'Logic', 'Joins two conditions. or: at least one is true. and: both are true. Click or to pick and.']
          ],
          review: {
            big: "The loop visits every LED. The if block decides which ones light.",
            text: [
              "A <b>condition</b> is a question that is either true or false, like x = 0. An <b>if block</b> holds a condition. It runs the blocks inside it only when the condition is true. You put an if block inside your Lesson 2 nested loop. The loop still visits all 25 LEDs, but only the ones where the condition is true light up. With if y = 4, only the bottom row lit.",
              "You can join two conditions into one. <b>or</b> is true when at least one part is true, so x = 0 or y = 0 lit the top row and the left column. <b>and</b> is true only when both parts are true, so x = 0 and y = 0 lit only the corner (0, 0)."
            ],
            words: [
              ["condition", "A question that is either true or false.", "x = 0 is true at (0, 3)"],
              ["if block", "Runs the blocks inside it only when the condition is true.", "if x = 0 then plot"],
              ["or", "True when at least one part is true.", "x = 0 or y = 0 is true at (0, 2)"],
              ["and", "True only when both parts are true.", "x = 0 and y = 0 is true only at (0, 0)"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Parts 1 and 2: add an if block to your nested loop, then join two conditions with or and and.' }, CODE_COACH],
          plan: ['Warm-up: Recess Rule', 'Read This First: What Is a Condition?', 'Part 1: One Condition', 'Part 2: Two Conditions: or, and', 'Wrap Up'],
          checks: [{
            label: 'Check: One Condition', when: 'after Question 2',
            html: '<table><tr><th>Point</th><th>Is y = 4 true?</th><th>Does it light?</th></tr><tr><td>(2, 4)</td><td>true</td><td>yes</td></tr><tr><td>(4, 0)</td><td>false</td><td>no</td></tr><tr><td>(0, 4)</td><td>true</td><td>yes</td></tr><tr><td>(3, 3)</td><td>false</td><td>no</td></tr><tr><td>(4, 4)</td><td>true</td><td>yes</td></tr></table><p>Every LED where y is 4 lights. That is the <b>bottom row</b>. Remember, y counts <b>down</b>, so y = 4 is the bottom.</p>'
          }, {
            label: 'Check: Or and And', when: 'after Question 4',
            html: '<table><tr><th>Point</th><th>x = 0 or y = 0</th><th>x = 0 and y = 0</th></tr><tr><td>(0, 2)</td><td>true</td><td>false</td></tr><tr><td>(3, 0)</td><td>true</td><td>false</td></tr><tr><td>(0, 0)</td><td>true</td><td>true</td></tr><tr><td>(2, 2)</td><td>false</td><td>false</td></tr></table><p><b>or</b> needs at least one part true. <b>and</b> needs both parts true. The only point where both are true is (0, 0).</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 has true or false for every point, and you opened the check. Question 3 says what shape lit up.',
            'Part 2: Question 4 has true or false for every point, and you opened the check. Question 5 has what lit up, your share link and your screenshot.',
            'Wrap Up: Question 6 explains or and and with a point from your program.'
          ]
        },
        {
          n: 4, title: "Make It Move", key: 'g8-u1-l4', status: 'ready', standards: ['6-8.PA.1', '6-8.PA.2'], last: "Last time, you put an if block inside your nested loop, so only some LEDs lit up. You also joined two conditions with or and and.", about: ["An animation is many pictures shown fast, one after another. Each picture is called a frame.", "Today you use a variable and the forever loop to make a dot slide across the micro:bit. Then you make it wrap around to the start and change how fast it moves."],
          q: "How do variables turn a picture into an animation?",
          blocks: [
            ['forever', 'forever', 'Basic', 'Repeats the blocks inside it again and again. Each time through is one frame.'],
            ['set-var', 'set [x] to [0]', 'Variables', 'Puts a number in a variable. Click Make a Variable first to name it.'],
            ['change-var', 'change [x] by [1]', 'Variables', 'Adds to a variable. change x by 1 moves a dot one LED.'],
            ['clear-screen', 'clear screen', 'Basic › … more', 'Turns off every LED.'],
            ['greater', '[x] > [4]', 'Logic', 'The = block with > picked. Asks if the first number is bigger.']
          ],
          review: {
            big: "Change a variable a little each frame, and the picture moves.",
            text: [
              "An <b>animation</b> is many pictures, called <b>frames</b>, shown fast, one after another. Each time through the <b>forever</b> loop is one frame: clear the screen, plot the dot at x, pause, then change x by 1. The dot moves one LED to the right each frame.",
              "The LEDs only go from 0 to 4, so once x reached 5 the dot ran off the edge. <b>if x &gt; 4 then set x to 0</b> sends it back to the left. <b>&gt;</b> means greater than. The pause sets the speed: a short pause is fast, and a long pause is slow. In Debug mode, you watched x reach 5 and then go back to 0."
            ],
            words: [
              ["animation", "Pictures shown fast, one after another, so something looks like it moves.", "A dot sliding across the micro:bit"],
              ["frame", "One picture in an animation.", "Frame 3 shows the dot at (2, 2)"],
              ["forever", "A loop that repeats the blocks inside it again and again, until you turn it off.", "Each time through forever is one frame"],
              ["&gt; (greater than)", "Asks if the first number is bigger than the second.", "5 &gt; 4 is true. 3 &gt; 4 is false."]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: "Parts 1 to 3: build the moving dot, make it wrap, and try different speeds on your micro:bit." }, CODE_COACH],
          plan: ["Warm-up: Flipbooks", "Read This First: Frames", "Part 1: Make the Dot Move", "Part 2: Wrap Around", "Part 3: Fast or Slow", "Wrap Up"],
          checks: [{
            label: "Check: Frames", when: "after Question 2",
            html: "<table><tr><th>Frame</th><th>x</th><th>LED</th></tr><tr><td>1</td><td>0</td><td>(0, 2)</td></tr><tr><td>2</td><td>1</td><td>(1, 2)</td></tr><tr><td>3</td><td>2</td><td>(2, 2)</td></tr><tr><td>4</td><td>3</td><td>(3, 2)</td></tr><tr><td>5</td><td>4</td><td>(4, 2)</td></tr><tr><td>6</td><td>5</td><td>None</td></tr><tr><td>7</td><td>6</td><td>None</td></tr></table><p>Frames 6 and 7 show <b>nothing</b>. x keeps going up, but there is no column 5 or 6, so the dot is off the grid. It never comes back. Part 2 fixes that.</p>"
          }, {
            label: "Check: Wrap Around", when: "after Question 4",
            html: "<table><tr><th>Frame</th><th>x</th><th>LED</th></tr><tr><td>5</td><td>4</td><td>(4, 2)</td></tr><tr><td>6</td><td>0</td><td>(0, 2)</td></tr><tr><td>7</td><td>1</td><td>(1, 2)</td></tr><tr><td>8</td><td>2</td><td>(2, 2)</td></tr></table><p>At the end of frame 5, x changes to 5. Is 5 &gt; 4? True, so the if block sets x to 0. The dot starts over on the left.</p><p>If your dot skips a column, check where the if block is. It should come after <b>change x by 1</b>.</p>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has x and the LED for all 7 frames, and you opened the check. Question 3 says what happened at the edge.",
            "Part 2: Question 4 has your trace, and you opened the check. Question 5 says what happened on the micro:bit and in Debug mode.",
            "Part 3: Question 6 has your speed test, your share link and your screenshot.",
            "Wrap Up: Question 7 uses the words variable and frame."
          ]
        },
        {
          n: 5, title: "Buttons and Choices", key: 'g8-u1-l5', status: 'ready', standards: ['6-8.PA.1', '6-8.CD.1'], last: "Last time, you made an animation. Each time through forever was one frame, change x by 1 moved the dot, and an if block sent it back to the start.", about: ["A program can remember a choice. What it remembers right now is called its state, and a variable holds it.", "Today the buttons change a variable instead of drawing a picture, and an if/else block shows the right picture. Then you use the buttons to control the speed of your Lesson 4 dot."],
          q: "How can a program react to what the user does?",
          blocks: [
            ['if-else', 'if [ ] then … else', 'Logic', 'Runs the top part if the condition is true, and the else part if it is false.']
          ],
          review: {
            big: "Buttons change the state. The forever loop shows what the state says.",
            text: [
              "A program’s <b>state</b> is what it remembers right now, kept in a variable. In your L5 Choices program, the variable mode was the state. The button <b>events</b> didn’t draw anything. They only changed mode. The forever loop checked mode again and again.",
              "An <b>if/else</b> block runs the top part when its condition is true, and the <b>else</b> part when it is false. If mode = 0, the heart showed. Otherwise, the smiley showed. Then you put a speed variable in the pause block, so button A slowed your Lesson 4 dot down and button B sped it up."
            ],
            words: [
              ["state", "What a program remembers right now, kept in a variable.", "mode is 1, so the smiley shows"],
              ["event", "Something that happens that a program can respond to.", "on button B pressed"],
              ["if/else", "Runs the top part if the condition is true. Runs the else part if it is false.", "if mode = 0 show a heart, else show a smiley"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: "Parts 1 and 2: make buttons change a variable, then use one to control your Lesson 4 dot." }, CODE_COACH],
          plan: ["Warm-up: Remember My Choice", "Read This First: Remember a Choice", "Part 1: Remember a Choice", "Part 2: Control the Speed", "Wrap Up"],
          checks: [{
            label: "Check: Mode Trace", when: "after Question 2",
            html: "<table><tr><th>What happens</th><th>mode</th><th>Picture</th></tr><tr><td>The program starts</td><td>0</td><td>Heart</td></tr><tr><td>Press B</td><td>1</td><td>Smiley</td></tr><tr><td>Press B again</td><td>1</td><td>Smiley</td></tr><tr><td>Press A</td><td>0</td><td>Heart</td></tr><tr><td>Press B</td><td>1</td><td>Smiley</td></tr></table><p>Pressing B twice doesn’t change anything the second time: mode is already 1. The buttons only set the state. The forever loop’s if/else picks the picture.</p>"
          }, {
            label: "Check: Speed Controls", when: "after Question 4",
            html: "<table><tr><th>Event</th><th>speed becomes</th><th>What you see</th></tr><tr><td>The program starts</td><td>200</td><td>The dot moves at the Lesson 4 speed</td></tr><tr><td>Press A</td><td>500</td><td>The dot slows down</td></tr><tr><td>Press B</td><td>50</td><td>The dot speeds up</td></tr></table><p>If the speed never changes, check the pause block. It must hold the round <b>speed</b> variable, not a number.</p>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has mode and the picture for every row, and you opened the check. Question 3 says if the real micro:bit matched.",
            "Part 2: Question 4 has what each button did, your share link and your screenshot, and you opened the check.",
            "Wrap Up: Question 5 explains what speed remembers, what changes it and how forever uses it."
          ]
        },
        {
          n: 6, title: 'Find the Bug', key: 'g8-u1-l6', status: 'ready', standards: ['6-8.PA.2', '6-8.CD.2', '6-8.PA.4'], last: "Last time, you used buttons to change a program’s state, kept in a variable named mode. An if/else block showed one picture or the other, and the buttons changed your dot’s speed.", about: ["Every programmer writes bugs. A bug is a mistake that makes a program do the wrong thing, even though it still runs.", "Today you find and fix three bugs using a routine programmers use: predict, run, compare, change one thing, retest. You will write each bug in a bug log."],
          q: 'How do programmers find a mistake they can’t see?',
          review: {
            big: "Predict, run, compare, change one thing, retest.",
            text: [
              "Every programmer writes bugs. A <b>bug</b> is a mistake that makes a program do the wrong thing, and to <b>debug</b> is to find it and fix it. Instead of guessing, you used a routine: <b>predict</b> what the program will do, <b>run</b> it, <b>compare</b> what you wanted with what happened, <b>change one thing</b>, and <b>retest</b>.",
              "Bug 1 was an <b>off-by-one</b> bug: <b>for index from 0 to 3</b> runs only 4 times, so one LED stayed off. You also fixed a wrong condition and a block in the wrong place, used Debug mode to watch a variable, and wrote each one in a <b>bug log</b>."
            ],
            words: [
              ["bug", "A mistake in a program that makes it do the wrong thing.", "The dot never moves"],
              ["debug", "To find a bug and fix it.", "Change 3 to 4, then test again"],
              ["off-by-one", "A bug where a loop runs one time too few or too many.", "for index from 0 to 3 lights 4 LEDs, not 5"],
              ["bug log", "A table that records each bug and how you fixed it.", "Bug 2: expected 1 LED, got 2"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Build each broken program from its picture, find the bug and fix it. Test in the simulator, then on your micro:bit.' }, CODE_COACH],
          plan: ['Warm-up: The Flat Cookies', 'Read This First: How Programmers Find Bugs', 'Part 1: Bug 1, The Short Row', 'Part 2: Bugs 2 and 3, Keep a Bug Log', 'Wrap Up'],
          checks: [{
            label: 'Check: Bug 1', when: 'after Question 2',
            html: '<p><b>Predict and run:</b> only <b>4</b> LEDs light, (0, 0) to (3, 0). (4, 0) stays off.</p><p><b>Why:</b> <b>for index from 0 to 3</b> runs 4 times: index is 0, 1, 2, 3. It never gets to 4. That’s an <b>off-by-one</b> bug.</p><p><b>Fix:</b> change the 3 to <b>4</b>. Then all 5 LEDs light.</p><p>If yours is different, add one sentence to Question 2 saying what you see now.</p>'
          }, {
            label: 'Check: Bugs 2 and 3', when: 'after Question 3',
            html: '<p><b>Bug 2:</b> two LEDs light, (3, 0) and (4, 0). <b>index &gt; 2</b> is true when index is 3 or 4. <b>Fix:</b> click the &gt; and pick <b>=</b>, so it says <b>index = 2</b>. Then only (2, 0) lights.</p><p><b>Bug 3:</b> the dot sits still at (1, 2). <b>change x by 1</b> is in <b>on start</b>, so it runs only once. In Debug mode, x stays at 1. <b>Fix:</b> move change x by 1 into <b>forever</b>, under pause. Then x goes up every frame and the dot slides right.</p><p>If yours is different, add one sentence to Question 3 saying what you see now.</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 has all four rows, and you opened the check.',
            'Part 2: Question 3 has rows 2 and 3 of the bug log, and you opened the check. Question 4 has your share link, screenshot and what the dot did.',
            'Wrap Up: Question 5 names a step and a bug.'
          ]
        },
        {
          n: 7, title: 'Write It Once', key: 'g8-u1-l7', status: 'ready', standards: ['6-8.PA.1', '6-8.DI.1'], last: "Last time, you fixed three bugs with the debug routine: predict, run, compare, change one thing, retest. One of them was an off-by-one bug, and you wrote each bug in a bug log.", about: ["When the same blocks show up in two places, a change means changing both. Miss one, and you have a bug.", "Today you put repeated blocks into a function. You define it once, call it from two buttons, and then change it in only one place."],
          q: 'Why do programmers turn repeated code into a function?',
          blocks: [
            ['function', 'function [name]', 'Advanced › Functions', 'Defines a function: a group of blocks with a name. Click Make a Function… and type a name.'],
            ['call', 'call [name]', 'Advanced › Functions', 'Runs the function. Put it anywhere you want those blocks to run.']
          ],
          review: {
            big: "Write it once in a function. Call it wherever you need it.",
            text: [
              "When the same blocks show up in two places, a change means changing both, and missing one makes a bug. A <b>function</b> is a group of blocks with a name, found in <b>Advanced › Functions</b>. You <b>define</b> it once by naming it and putting the blocks inside.",
              "Then you <b>call</b> it, which runs it, from anywhere in the program. Your flashBox function was called from button A and button B. When you changed the box inside flashBox, both buttons changed, and you only changed one place."
            ],
            words: [
              ["function", "A group of blocks with a name, so you can use them again.", "function flashBox"],
              ["define", "To build a function: name it and put the blocks inside.", "Put show leds, pause and clear screen in flashBox"],
              ["call", "To run a function from somewhere else in the program.", "call flashBox in on button A pressed"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Functions are in Advanced › Functions. Build flashBox, call it from both buttons, then test on your micro:bit.' }, CODE_COACH],
          plan: ['Warm-up: Say It Once', 'Read This First: What Is a Function?', 'Part 1: Make a Function', 'Part 2: Change It Once', 'Wrap Up'],
          checks: [{
            label: 'Check: Spot the Repeat', when: 'after Question 2',
            html: '<p><b>The same in both buttons:</b> <b>show leds</b> (the box), <b>pause (ms) 500</b> and <b>clear screen</b>. Only the show icon at the end is different.</p><p><b>Without a function:</b> 2 places to change, one in each button.</p><p><b>With flashBox:</b> 1 place, inside the function.</p><p>If yours is different, add one sentence to Question 2 saying what you see now.</p>'
          }],
          finish: [
            'Warm-up: Question 1 is answered.',
            'Part 1: Question 2 is filled in and you opened the check. Question 3 says what each button did.',
            'Part 2: Question 4 has your prediction and what happened. Question 5 has your share link and screenshot.',
            'Wrap Up: Question 6 uses the words define and call.'
          ]
        },
        {
          n: 8, title: 'Functions That Take Input', key: 'g8-u1-l8', status: 'ready', standards: ['6-8.PA.1'], last: "Last time, you made a function named flashBox. You defined it once and called it from both buttons, so one change inside it changed both.", about: ["Your Lesson 7 function did the exact same thing every time you called it. What if you want the same steps with a small change, like lighting row 0 one time and row 4 the next?", "Today you give a function a parameter, a blank you fill in each time you call it. Then you build a function with two parameters."],
          q: 'How can one function draw something different every time?',
          blocks: [
            ['function-param', 'function [name] [parameter]', 'Advanced › Functions', 'Makes a function with a parameter, a blank you fill in each time you call it. Click Make a Function…, then Number to add one.'],
            ['call-param', 'call [name] [value]', 'Advanced › Functions', 'Runs the function and fills in its parameter with the value you type.']
          ],
          review: {
            big: "A parameter is a blank in a function. You fill it in each time you call it.",
            text: [
              "You gave a function a <b>parameter</b>: a name in the function block, like <b>y</b> in drawRow (y). Inside the function, y stood for whatever number the call gave it. The number you put in the call is the <b>argument</b>. call drawRow [0] lit the top row, and call drawRow [4] lit the bottom row, with the same function.",
              "Then you built dot (x, y), a function with two parameters. The first <b>value</b> in the call went to x and the second went to y, so button A and button B lit the dot in two different places with only one plot block."
            ],
            words: [
              ["parameter", "A name in a function that stands for a value the call fills in.", "y in function drawRow (y)"],
              ["argument", "The value you put in the call.", "call drawRow 2: the argument is 2"],
              ["value", "A number (or other piece of data) a block uses.", "0, 2 and 4 are values for y"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: "Parts 1 and 2: build drawRow (y), then dot (x, y), and test them in the simulator and on your micro:bit." }, CODE_COACH],
          plan: ["Warm-up: Same Order, Different Choice", "Read This First: A Blank to Fill In", "Part 1: One Parameter", "Part 2: Two Parameters", "Wrap Up"],
          checks: [{
            label: "Check: One Parameter", when: "after Question 2",
            html: "<table><tr><th>The call</th><th>Which LEDs light</th></tr><tr><td>call drawRow [0]</td><td>The top row: (0, 0) to (4, 0)</td></tr><tr><td>call drawRow [4]</td><td>The bottom row: (0, 4) to (4, 4)</td></tr><tr><td>call drawRow [2]</td><td>The middle row: (0, 2) to (4, 2)</td></tr></table><p>The argument becomes y, and y is the row. y goes <b>down</b>, so 0 is the top and 4 is the bottom. If yours is different, add one sentence saying what you see now.</p>"
          }, {
            label: "Check: Two Parameters", when: "after Question 3",
            html: "<table><tr><th>Button</th><th>The call</th><th>Where the dot appears</th></tr><tr><td>A</td><td>call dot [1] [3]</td><td>(1, 3): second from the left, fourth row down</td></tr><tr><td>B</td><td>call dot [3] [1]</td><td>(3, 1): fourth from the left, second row down</td></tr></table><p>The first value in the call goes to the first parameter (x) and the second goes to y. Swapping them moves the dot. If yours is different, add one sentence saying what you see now.</p>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has a prediction and a result for every call, and you opened the check.",
            "Part 2: Question 3 has your predictions and results, and you opened the check. Question 4 has your share link and screenshot.",
            "Wrap Up: Question 5 explains parameter and argument with drawRow."
          ]
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 9, title: 'Plan the Library', key: 'g8-u1-project', status: 'ready', standards: ['6-8.DI.1', '6-8.DI.4'], group: true, quiz: 'test', last: "Last time, you gave functions parameters. The argument in each call filled in the blank, so call drawRow [0] and call drawRow [4] lit different rows with the same function.", button: 'Open our project guide',
          q: 'What makes a function easy for someone else to use?',
          about: ['Today you start the Function Library project. It uses one project guide for all five project days. One of you makes the copy and types in your partner’s email, and you both type in it.', 'Day 1: pick a theme with your partner, plan 3 or 4 functions (name, parameters, what it does, an example call) and write pseudocode for one of them. Show your plan to your teacher.'],
          review: {
            big: 'Plan first. A clear name and a clear example call make a function easy for anyone to use.',
            text: [
              'We started our Function Library project. A <b>library</b> is a set of functions on one theme, like a toolbox, that other programmers can use without knowing how each one works inside.',
              'We planned each function: its name, its parameters, what it does and an example call. Then we wrote <b>pseudocode</b>, a plan in plain words, one step per line, before building anything.'
            ],
            words: [
              ['library', 'A set of functions on one theme that other programmers can use.', 'A Shapes library with row(y) and box()'],
              ['pseudocode', 'A plan for a program written in plain words, one step per line.', 'for x from 0 to 4, plot x [x] y [y]']
            ]
          },
          finish: ['Day 1: Questions 1 to 3 have your theme, a plan for 3 or 4 functions and pseudocode for your two-parameter function.', 'Day 1: your plan passes every Check Yourself item, and your teacher saw it.']
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 10, title: 'Build the Library', key: 'g8-u1-project', status: 'ready', standards: ['6-8.PA.1', '6-8.PA.4', '6-8.CD.2'], group: true, quiz: 'test', last: "Last class, you planned your library: its theme, 3 or 4 functions with their names, parameters and example calls, and pseudocode for one of them.", button: 'Open our project guide',
          q: 'How do you turn a plan into working functions?',
          about: ['Open the same Function Library project guide you used on Day 1. Your plan is still there.', 'Day 2: build one function at a time, test it right away and add a comment to it. Then build a demo that calls every function.'],
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Build your library in one project. Functions are under Advanced › Functions.' }, CODE_COACH],
          review: {
            big: 'Build one function, test it, comment it. Then build the next one.',
            text: [
              'We built our library one function at a time and tested each one right away with a <b>call</b> block, so a bug could only be in the function we just built.',
              'We added a <b>comment</b> to every function (right-click › Add Comment). A good comment says what the function does, what each parameter means and gives an example call.'
            ],
            words: [
              ['comment', 'A note in the program for people to read. The micro:bit skips it.', '“row: lights row y. y is 0 to 4.”'],
              ['documentation', 'The comments and notes that explain how to use code.', 'Every function’s comment, together']
            ]
          },
          finish: ['Day 2: Question 4 has your share link, a screenshot and the list of functions you built.', 'Day 2: every function has a comment, and Question 5 names a bug you fixed.']
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 11, title: 'Test the Library', key: 'g8-u1-project', status: 'ready', standards: ['6-8.PA.2'], group: true, quiz: 'test', last: "Last class, you built your library one function at a time, tested each one right away and added a comment to it. Then you built a demo that calls every function.", button: 'Open our project guide',
          q: 'How do you know a function works for every input?',
          about: ['Open the same Function Library project guide one more time.', 'Day 3: write 3 test cases for each function, including an edge case. Fill in what you expect before you run each one, then fix anything that fails and test it again.'],
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Run each test case in the simulator, then on your micro:bit.' }, CODE_COACH],
          review: {
            big: 'Write what you expect before you run it. Test the edges, not only the easy middle.',
            text: [
              'We tested every function with <b>test cases</b>: a call, the result we <b>expected</b>, and the <b>actual</b> result. If they match, the test passes.',
              'We included <b>edge cases</b>, tests at the very edge like 0, 4 or a number that is too big. When a test failed, we changed one thing and ran it again.'
            ],
            words: [
              ['test case', 'One call with the result you expect, then the result you actually got.', 'row(2): expect the middle row'],
              ['expected', 'What should happen, written before you run the test.', 'Nothing lights'],
              ['actual', 'What really happened when you ran the test.', 'Nothing lit'],
              ['edge case', 'A test at the very edge of what the function allows.', 'row(0), row(4) or row(7)']
            ]
          },
          finish: ['Day 3: Question 6 has 3 test cases for each function, with at least one edge case each, and Expected filled in before Actual.', 'Day 3: Question 7 explains a failed test and the fix, or which edge case you worried about most.']
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 12, title: 'Swap and Credit', key: 'g8-u1-project', status: 'ready', standards: ['6-8.PA.3', '6-8.IC.1', '6-8.PA.4'], group: true, quiz: 'test', last: "Last class, you tested every function with test cases, writing what you expected before you ran each one. You included edge cases and fixed anything that failed.", button: 'Open our project guide',
          q: 'How do programmers build on each other’s code fairly?',
          about: ['Open the same Function Library project guide.', 'Day 4: trade share links with another pair. Build a new program with their library using only their comments, give them credit in a comment, and give them feedback on their comments.'],
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: 'Open the other pair’s share link and click Edit Code to make your own copy.' }, CODE_COACH],
          review: {
            big: 'Use other people’s code the way they explain it, and always give them credit by name.',
            text: [
              'We traded libraries with another pair and built something new with their functions, reading only their comments. That showed us how clear their comments were, and how clear ours needed to be.',
              'We gave them <b>credit</b> with a comment at the top of our program, like “Uses the Shapes library by Ana and Ben.” Then we gave them <b>feedback</b> on one comment that was easy and one that was confusing.'
            ],
            words: [
              ['credit', 'Naming the people whose work you used.', '“Uses the Emoji library by Ana and Ben”'],
              ['reuse', 'Using code someone already wrote instead of writing it again.', 'Calling their row() in your program'],
              ['feedback', 'Kind, specific comments that help someone improve.', '“Your box comment should say what size means.”']
            ]
          },
          finish: ['Day 4: Question 8 has whose library you used, your new program’s share link, what it does and your credit line.', 'Day 4: Question 9 gives the other pair feedback on their comments.']
        },
        {
          n: 13, title: 'Same Program, Typed Code', key: 'g8-u1-l13', status: 'ready', standards: ['6-8.PA.1'], quiz: 'test', last: "Last class, you traded libraries with another pair and built a new program using only their comments. You gave them credit in a comment and gave them feedback.", about: ["Since Lesson 1, you’ve written code by dragging blocks. Most programmers type their code instead, and MakeCode can show the same program either way.", "Today you paste your Lesson 4 program into MakeCode as JavaScript and match each block to a line of typed code. Then you change the program by typing and learn about syntax."],
          q: 'What changes, and what stays the same, when blocks become text?',
          review: {
            big: "Blocks and typed code are two ways to write the same program.",
            text: [
              "You opened your Lesson 4 program as <b>JavaScript</b>, a typed programming language. Every block became a line of <b>typed code</b>, in the same order. plot x [x] y [2] became led.plot(x, 2): the drawer, the block, then the blanks inside ( ) with a comma between them. The { and } marks show what is inside forever and if.",
              "Then you changed the program by typing. Changing 200 to 50 changed the pause block too, so typed code and blocks are the same program. When you deleted a ) on purpose, MakeCode showed a red line. That’s a <b>syntax</b> error: typed code has spelling and punctuation rules that blocks handle for you."
            ],
            words: [
              ["JavaScript", "A typed programming language. MakeCode can show your blocks in it.", "led.plot(x, 2)"],
              ["typed code", "A program written as text instead of blocks.", "basic.pause(200)"],
              ["syntax", "The spelling and punctuation rules of typed code.", "Every ( needs a matching )"]
            ]
          },
          resources: [{ title: 'MakeCode for micro:bit', url: 'https://makecode.microbit.org', text: "Start a new project. Use the switch at the top to go between Blocks and JavaScript." }, CODE_COACH],
          // Pasted into a new project, because Lesson 5 changed everyone's own L4 Move (it uses a speed variable now).
          code: { title: 'Code to copy', text: 'This is your Lesson 4 program, typed. Your guide tells you when to copy it.', lines: 'let x = 0\nbasic.forever(function () {\n    basic.clearScreen()\n    led.plot(x, 2)\n    basic.pause(200)\n    x += 1\n    if (x > 4) {\n        x = 0\n    }\n})' },
          plan: ["Warm-up: Two Ways to Say It", "Read This First: Blocks Become Text", "Part 1: Match Blocks to Lines", "Part 2: Type a Change", "Wrap Up"],
          checks: [{
            label: "Check: Blocks to Lines", when: "after Questions 2 and 3",
            html: "<table><tr><th>Block</th><th>JavaScript</th></tr><tr><td>set x to [0]</td><td>let x = 0</td></tr><tr><td>clear screen</td><td>basic.clearScreen()</td></tr><tr><td>plot x [x] y [2]</td><td>led.plot(x, 2)</td></tr><tr><td>pause (ms) [200]</td><td>basic.pause(200)</td></tr><tr><td>change x by [1]</td><td>x += 1</td></tr><tr><td>if [x &gt; 4] then</td><td>if (x &gt; 4) {</td></tr></table><p><b>{ and }</b> mark where the inside of a block starts and stops. Everything between them runs inside forever (or inside the if). If yours is different, add one sentence saying what you see now.</p>"
          }, {
            label: "Check: Type a Change", when: "after Question 4",
            html: "<p><b>led.plot(x, 2) → led.plot(2, x):</b> the plot block now says plot x [2] y [x], and the dot moves <b>down</b> the middle column instead of across the middle row.</p><p><b>Deleting a ):</b> MakeCode shows a red squiggly line where the problem is, and it can’t turn the code back into blocks until you fix it. That’s a syntax error. If yours is different, add one sentence saying what you see now.</p>"
          }],
          finish: [
            "Warm-up: Question 1 is answered.",
            "Part 1: Question 2 has a line of JavaScript for every block. Question 3 says what { and } do, and you opened the check.",
            "Part 2: Question 4 has what happened after each change, your share link and your screenshot, and you opened the check.",
            "Wrap Up: Question 5 names two things that stayed the same and one that changed."
          ]
        },
        {
          // Project days use the unit project's guide and registry row, so they open when the project opens.
          n: 14, title: 'Library Showcase', key: 'g8-u1-project', status: 'ready', standards: ['6-8.PA.4', '6-8.PA.2'], group: true, quiz: 'test', last: "Last time, you looked at your Lesson 4 program in JavaScript and saw that blocks and typed code are the same program. Before that, you swapped libraries with another pair and gave them credit.", button: 'Open our project guide',
          q: 'What makes a library worth sharing?',
          about: ['Open the same Function Library project guide for the last time.', 'Day 5: demo your library, show your test table and one bug you fixed, and visit two other pairs. Then each of you writes your own reflection, and you check your work against the rubric at the end of the guide.'],
          review: {
            big: 'A library is worth sharing when it works, it’s tested, and the comments let anyone use it.',
            text: [
              'We gave a <b>demo</b> of our library: our demo program called every function, and we showed our test table and one bug we fixed.',
              'We wrote a <b>reflection</b> on our own part of the project: one design choice we made and why, and what we would change with one more day.'
            ],
            words: [
              ['demo', 'Showing a program working and explaining it.', 'Pressing A and B to run every function'],
              ['reflection', 'Thinking back on your work: what you did, why, and what you’d change.', '“I added a speed parameter because…”']
            ]
          },
          finish: ['Day 5: Question 10 has feedback from at least two visitors. Question 11 has a reflection from each of you.', 'Every item in Before You Finish is checked, and you checked your project against the rubric.']
        }
      ]
    },
    {
      n: 2, title: 'Machines That Learn', theme: 'purple', draft: true,
      question: 'How can a machine learn to recognize something, and who might it get wrong?',
      blurb: 'Train a machine learning model in Code.org’s AI Lab on data your team collects, build it into an app, and find out who it works for and who it gets wrong.',
      project: { key: 'g8-u2-project', title: 'Machine Learning App', status: 'soon',
        text: 'An app built around a model your team trained, tested on people and data it hasn’t seen.' },
      lessons: [
        { n: 1, title: "Teach the Computer", key: 'g8-u2-l1', status: 'soon', q: "How can a computer learn from examples?" },
        { n: 2, title: "Choose the Data", key: 'g8-u2-l2', status: 'soon', q: "What examples does a model need to learn from?" },
        { n: 3, title: "Train and Test", key: 'g8-u2-l3', status: 'soon', q: "How do you know if a model learned the right thing?" },
        { n: 4, title: "More and Better Data", key: 'g8-u2-l4', status: 'soon', q: "Why does a model make mistakes, and how does better data help?" },
        { n: 5, title: "Who Does It Fail?", key: 'g8-u2-l5', status: 'soon', q: "Does your model work for everyone?" },
        { n: 6, title: "A Model in an App", key: 'g8-u2-l6', status: 'soon', q: "How does an app use a trained model?" },
        { n: 7, title: "Project: Plan the App", key: 'g8-u2-l7', status: 'soon', q: "What problem will your model help with?" },
        { n: 8, title: "Project: Collect Your Data", key: 'g8-u2-l8', status: 'soon', q: "How do you gather fair, useful examples?" },
        { n: 9, title: "Project: Train Your Model", key: 'g8-u2-l9', status: 'soon', q: "How do you know your model is ready?" },
        { n: 10, title: "Project: Build the App", key: 'g8-u2-l10', status: 'soon', q: "How do you connect the model to your app?" },
        { n: 11, title: "Project: Test With New People", key: 'g8-u2-l11', status: 'soon', q: "How does the app do with people it hasn't seen?" },
        { n: 12, title: "Project: Share and Reflect", key: 'g8-u2-l12', status: 'soon', q: "Who does your app work for, and who might it fail?" }
      ]
    },
    {
      n: 3, title: 'Apps with Devices', theme: 'teal', draft: true,
      question: 'How can an app and a device work together?',
      blurb: 'Program apps in Code.org App Lab that use the micro:bit’s buttons, lights and sensors, then design an app and device together for a specific user.',
      project: null,
      lessons: [
        { n: 1, title: "Apps Meet Devices", key: 'g8-u3-l1', status: 'soon', q: "How can an app and a device work together?" },
        { n: 2, title: "Connect the micro:bit", key: 'g8-u3-l2', status: 'soon', q: "How do you link a micro:bit to an app?" },
        { n: 3, title: "Buttons as Input", key: 'g8-u3-l3', status: 'soon', q: "How can a real button control an app?" },
        { n: 4, title: "Lights as Output", key: 'g8-u3-l4', status: 'soon', q: "How can an app light up the micro:bit?" },
        { n: 5, title: "Sensors in an App", key: 'g8-u3-l5', status: 'soon', q: "How can an app use what the device senses?" },
        { n: 6, title: "React to the Device", key: 'g8-u3-l6', status: 'soon', q: "How does an app respond the moment the device changes?" },
        { n: 7, title: "Show What's Happening", key: 'g8-u3-l7', status: 'soon', q: "How does an app show the user what the device is doing?" },
        { n: 8, title: "Code or Device?", key: 'g8-u3-l8', status: 'soon', q: "How do you tell if a problem is in the code or the hardware?" },
        { n: 9, title: "Design for a User", key: 'g8-u3-l9', status: 'soon', q: "Who will use your app and device, and what do they need?" },
        { n: 10, title: "Project: Prototype on Paper", key: 'g8-u3-l10', status: 'soon', q: "What will the app look like, and what will the device do?" },
        { n: 11, title: "Project: Build the Interface", key: 'g8-u3-l11', status: 'soon', q: "How do your sketches become screens?" },
        { n: 12, title: "Project: Connect the Device", key: 'g8-u3-l12', status: 'soon', q: "How do the app and the micro:bit talk?" },
        { n: 13, title: "Project: Test With a User", key: 'g8-u3-l13', status: 'soon', q: "What happens when someone else uses it?" },
        { n: 14, title: "Project: Improve", key: 'g8-u3-l14', status: 'soon', q: "Which changes will help your user most?" },
        { n: 15, title: "Project: Polish and Document", key: 'g8-u3-l15', status: 'soon', q: "Could someone else use and understand it?" },
        { n: 16, title: "Project: Demo Day", key: 'g8-u3-l16', status: 'soon', q: "What does your app and device do, and why does it matter?" }
      ]
    },
    {
      n: 4, title: 'Capstone: Smart School Device', theme: 'orange', draft: true,
      question: 'Can we build a device that solves a real problem at our school?',
      blurb: 'Survey the people who have a real problem at school, plan with flowcharts and pseudocode, build a micro:bit device that senses something and sends data, test it with real users and improve it. The semester ends with a showcase for teachers and staff.',
      project: { key: 'g8-u4-project', title: 'Smart School Device', status: 'soon',
        text: 'Your team’s working device, its test plan and troubleshooting log, and a demo at the showcase.' },
      lessons: [
        { n: 1, title: "Find a Real Problem", key: 'g8-u4-l1', status: 'soon', q: "What problem at our school could a device help with?" },
        { n: 2, title: "Ask the People Who Have It", key: 'g8-u4-l2', status: 'soon', q: "What do the people with the problem actually need?" },
        { n: 3, title: "Define the Problem", key: 'g8-u4-l3', status: 'soon', q: "What exactly will your device do, and for whom?" },
        { n: 4, title: "Brainstorm Devices", key: 'g8-u4-l4', status: 'soon', q: "What are all the ways a micro:bit could help?" },
        { n: 5, title: "Pick and Pitch", key: 'g8-u4-l5', status: 'soon', q: "Which idea is best, and can you convince others?" },
        { n: 6, title: "Plan With a Flowchart", key: 'g8-u4-l6', status: 'soon', q: "What will your device do, step by step?" },
        { n: 7, title: "Plan With Pseudocode", key: 'g8-u4-l7', status: 'soon', q: "How will your code be organized?" },
        { n: 8, title: "Privacy and Consent", key: 'g8-u4-l8', status: 'soon', q: "Who is being measured, and do they know?" },
        { n: 9, title: "Build: Sense", key: 'g8-u4-l9', status: 'soon', q: "How will your device measure the world?" },
        { n: 10, title: "Build: Decide", key: 'g8-u4-l10', status: 'soon', q: "How will your device decide what to do?" },
        { n: 11, title: "Build: Send by Radio", key: 'g8-u4-l11', status: 'soon', q: "How will your device send its data?" },
        { n: 12, title: "Build: Receive and Show", key: 'g8-u4-l12', status: 'soon', q: "How will someone see the data?" },
        { n: 13, title: "Write a Test Plan", key: 'g8-u4-l13', status: 'soon', q: "How will you prove your device works?" },
        { n: 14, title: "Security Check", key: 'g8-u4-l14', status: 'soon', q: "Who can read or change your device's data?" },
        { n: 15, title: "Prototype Check-In", key: 'g8-u4-l15', status: 'soon', q: "Does the whole system work from start to finish?" },
        { n: 16, title: "First User Test", key: 'g8-u4-l16', status: 'soon', q: "What happens when a real user tries it?" },
        { n: 17, title: "Improve From Users", key: 'g8-u4-l17', status: 'soon', q: "Which changes matter most to your users?" },
        { n: 18, title: "Troubleshooting Log", key: 'g8-u4-l18', status: 'soon', q: "How do you track and fix what goes wrong?" },
        { n: 19, title: "Second User Test", key: 'g8-u4-l19', status: 'soon', q: "Did your changes work?" },
        { n: 20, title: "Finish the Device", key: 'g8-u4-l20', status: 'soon', q: "What will make your device ready to show?" },
        { n: 21, title: "Document It", key: 'g8-u4-l21', status: 'soon', q: "Could another team set up and use your device?" },
        { n: 22, title: "Showcase Prep", key: 'g8-u4-l22', status: 'soon', q: "How will you show your device to teachers and staff?" },
        { n: 23, title: "Showcase", key: 'g8-u4-l23', status: 'soon', q: "What problem did you solve, and how do you know?" },
        { n: 24, title: "Reflect", key: 'g8-u4-l24', status: 'soon', q: "How have you grown as a programmer and designer?" }
      ]
    }
  ],
  grading: [
    ['Unit projects', '45%', 'Four projects, each graded with a rubric. The capstone counts the most.'],
    ['Activity guides', '30%', 'Your daily activity guide for each lesson'],
    ['Quizzes and checkpoints', '25%', 'Short quizzes about every five lessons, and capstone milestones such as the survey, plan, prototype and user test']
  ],
  needs: ['A class Chromebook (they stay in our room, so there’s nothing to bring)', 'Your school Google account', 'Your class Code.org account, which your teacher sets up for you', 'A willingness to try things, get them wrong and try again'],
  ai: 'You won’t use open AI chatbots in this course. In Unit 1 you can use the Code Coach, a Gem your teacher made, for hints and practice. It won’t write your code for you. In Unit 2 you will train your own machine learning model in Code.org’s AI Lab, build it into an app, and test who it works for and who it fails. In CFDA you will learn how AI tools like Gemini work and use them in every unit.'
});
