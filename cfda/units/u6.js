// Unit 6. Loaded by index.html after course.js. Edit this file to change Unit 6.
// Shared settings (SCRIPT_URL, STATUS_URL, GEMS) live in course.js.
// links: extra buttons on a lesson page, as [label, url, note].

COURSE.units.push({
  n: 6,
  title: 'Coding with AI',
  question: 'How do I get a computer, or an AI, to do exactly what I want?',
  colors: { main: '#2E7D32', light: '#E5F2E5', dark: '#1B4720' },
  blurb: 'Learn to think like a computer and read Python. Then use Gemini to help build a tool that solves a real problem, and make it yours: test it, fix the bugs the AI made, add a feature by hand and demo it to the class.',
  project: {
    key: 'u6project',
    title: 'Build a Tool Project Guide',
    text: 'One shared file for you and your partner. One person clicks first and types in their partner’s email. After that, the partner clicks the same button to open the same file.'
  },
  lessons: [
    {
      n: 1,
      title: 'Algorithms Are Everywhere',
      key: 'u6l1',
      status: 'ready',
      q: 'Who decided what shows up on your feed?',
      plan: [['Warm-up: Why Did Your App Show You That?', 4], ['Read This First: Algorithms', 6], ['Part 1: Spot the Algorithm', 8], ['Part 2: Write Your Own Algorithm', 10], ['Part 3: Inside the Feed (Gemini)', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Spot the Algorithm',
          when: 'after Question 2',
          html: '<table><tr><th>Thing</th><th>Input</th><th>One step</th><th>Output</th></tr><tr><td>Recipe</td><td>Pasta, cheese, milk, butter</td><td>Boil the pasta for 7 minutes</td><td>Mac and cheese</td></tr><tr><td>GPS</td><td>Where you are, where you want to go, traffic</td><td>Compare possible routes and pick the fastest</td><td>Turn-by-turn directions</td></tr><tr><td>Music app</td><td>What you played, skipped and liked</td><td>Find songs that people with similar taste played</td><td>The next song</td></tr><tr><td>Vending machine</td><td>Money and the button you press</td><td>Check that enough money was paid</td><td>A snack and your change</td></tr><tr><td>Bell system</td><td>The clock time and the schedule</td><td>When the time matches the schedule, ring</td><td>The bell</td></tr></table><p>Your steps can be different. What matters is that each one is an exact action.</p>'
        },
        {
          label: 'Check: Inside the Feed',
          when: 'after Question 7',
          html: '<p><b>Question 5:</b> feed algorithms use things like what you watched and for how long, what you liked, shared, commented on or skipped, who you follow, what people with similar habits watched, how new a video is, and your device, language and location.</p><p><b>Question 6:</b> you can’t check the exact recipe or how much each input counts. Companies keep the details secret because they’re valuable and because people would try to game the system.</p><p><b>Question 7:</b> a strong answer says people wrote the algorithm and chose what it should reward (usually keeping you watching), and the algorithm uses <b>your own behavior</b> as its input. So it’s partly the company and partly you.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'The algorithm table (Question 2) is done.', 'Your algorithm and your partner’s fix (Questions 3 and 4) are done.', 'Questions 5 to 7 are answered.', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.']
    },
    {
      n: 2,
      title: 'Exact Instructions',
      key: 'u6l2',
      status: 'ready',
      q: 'Why can’t a computer just figure it out?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Computers Take You Literally', 5], ['Part 1: Out of Order', 6], ['Part 2: The Grid Robot', 12], ['Part 3: Make It Precise', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · The order of the steps in an algorithm is called its…</td><td><b>A.</b> sequence</td><td>Sequence means order. Changing it can change the result.</td></tr><tr><td>2 · In 1947, Grace Hopper’s team found a real bug in a computer. What was it?</td><td><b>B.</b> A moth stuck in a part</td><td>They taped the moth into their logbook: “First actual case of bug being found.”</td></tr><tr><td>3 · If you tell a computer “make a sandwich,” it will…</td><td><b>B.</b> Do nothing useful unless every step is spelled out</td><td>Computers do exactly what you say, not what you mean.</td></tr><tr><td>4 · Finding and fixing a mistake in a program is called…</td><td><b>A.</b> debugging</td><td>A bug is the mistake; debugging is fixing it.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Out of Order',
          when: 'after Question 2',
          html: '<p><b>Question 1:</b> 1 Unlock your phone · 2 Open the Messages app · 3 Tap the person’s name · 4 Tap the box at the bottom · 5 Type your message · 6 Tap Send. (Some phones let you tap the box first; the key is that Send is last.)</p><p><b>Question 2:</b> an empty message would send, or nothing would happen. The bug is the step in the wrong place: Tap Send.</p>'
        },
        {
          label: 'Check: The Grid Robot',
          when: 'after Question 5',
          html: '<p><b>Question 3:</b> A1 → FORWARD 4 → E1. RIGHT: now facing down. FORWARD 2 → E3. RIGHT: now facing left. FORWARD 1 → <b>D3, facing left</b>.</p><p><b>Question 4:</b> the bug is <b>LEFT</b>. From E1, turning left faces up, and FORWARD 2 would drive off the grid. The fix: FORWARD 4 · <b>RIGHT</b> · FORWARD 2, which ends on E3.</p><p><b>Question 5:</b> many programs work. Two examples: FORWARD 4 · RIGHT · FORWARD 4 (across the top, then down column E) or RIGHT · FORWARD 4 · LEFT · FORWARD 4 (down column A, then across row 5). If your partner had to guess anything, that was a bug.</p>'
        },
        {
          label: 'Check: Make It Precise',
          when: 'after Question 7',
          html: '<p>Examples: <b>Pasta:</b> “Boil 4 cups of water, add the pasta, set a timer for 9 minutes, then pour it into a strainer.” <b>Turn:</b> “At the second stoplight, turn left onto Main Street.” <b>Password:</b> “Use at least 12 characters, include a number, and don’t use your name or birthday.”</p><p>Gemini often finds more to guess (How much salt? Which strainer?). Real programs have to answer every one of those questions.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Questions 1 and 2 are done.', 'The grid robot programs (Questions 3 to 5) are done.', 'The precise versions and Question 7 are done.', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.']
    },
    {
      n: 3,
      title: 'Reading Python',
      key: 'u6l3',
      status: 'ready',
      q: 'Can you read code you’ve never seen?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Code Has Grammar', 5], ['Part 1: Open Your Notebook', 4], ['Part 2: Predict, Then Run', 8], ['Part 3: Mystery Lines', 10], ['Part 4: Broken on Purpose', 5], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · Python, the programming language, is named after…</td><td><b>B.</b> A British comedy show</td><td>Its creator, Guido van Rossum, named it after the comedy show Monty Python’s Flying Circus.</td></tr><tr><td>2 · In Python, a line that starts with # is…</td><td><b>A.</b> A comment that Python ignores</td><td>Comments are notes for people.</td></tr><tr><td>3 · print("Hi") does what?</td><td><b>B.</b> Shows Hi on the screen</td><td>print() shows text on the screen.</td></tr><tr><td>4 · If one quotation mark is missing in a line of Python, the program…</td><td><b>B.</b> Stops with an error</td><td>Python’s grammar (syntax) has to be exact.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Predict, Then Run',
          when: 'after Question 3',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">Lunch today is pizza<br>I ate 3 slices<br>6</pre><p>print() puts a space between each thing separated by a comma. <b>slices * 2</b> is 3 × 2 = 6 (* means multiply).</p><p><b>Question 3:</b> the two comment lines that start with # were skipped (# Cell 3.2 and # This program prints…). Lines like food = "pizza" also showed nothing: they store a value but don’t print it.</p>'
        },
        {
          label: 'Check: Mystery Lines',
          when: 'after Question 5',
          html: '<table><tr><th>Code</th><th>Showed</th><th>What it does</th></tr><tr><td>len(word)</td><td>10</td><td>Counts the characters in “chromebook”</td></tr><tr><td>word.upper()</td><td>CHROMEBOOK</td><td>Makes a copy of the text in capital letters</td></tr><tr><td>round(7.68, 1)</td><td>7.7</td><td>Rounds 7.68 to 1 decimal place</td></tr><tr><td>max(4, 19, 7)</td><td>19</td><td>Gives the biggest value</td></tr></table><p><b>Question 5:</b> Gemini is usually right about simple questions like this, but the documentation is the official source, written by the people who make Python. When they disagree, trust the documentation, then test it in your notebook.</p>'
        },
        {
          label: 'Check: Broken on Purpose',
          when: 'after Question 6',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">SyntaxError: &#39;(&#39; was never closed</pre><p>The opening parenthesis after print has no closing one. Fix: <b>print("Go Pacers!")</b>. Error messages tell you the kind of problem and the line where Python noticed it.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Cell 3.1 ran, and Question 1 is answered.', 'The prediction table and Question 3 are done.', 'The mystery-lines table and Question 5 are done.', 'Cell 3.4 is fixed, and Question 6 is answered.', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 4,
      title: 'Variables, Input and Output',
      key: 'u6l4',
      status: 'ready',
      q: 'How does a program remember what you tell it?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Boxes With Names', 6], ['Part 1: Ask and Answer', 5], ['Part 2: What Type Is It?', 6], ['Part 3: The input() Trap', 8], ['Part 4: Your Turn: Pizza Planner', 9], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · A variable in Python is…</td><td><b>A.</b> A named place that stores a value</td><td>score = 0 makes a variable named score.</td></tr><tr><td>2 · When a user types 15 into input(), Python gets…</td><td><b>B.</b> The text "15"</td><td>input() always gives back text, even if it looks like a number.</td></tr><tr><td>3 · True and False are what type of value?</td><td><b>C.</b> Boolean</td><td>Same Boolean as in Unit 5: only two possible values.</td></tr><tr><td>4 · Which variable name is clearest?</td><td><b>C.</b> total_slices</td><td>Clear names make code easier to read.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: The input() Trap',
          when: 'after Question 4',
          html: '<p><b>Question 2:</b> age is int, height is float, team is str, is_senior is bool. (Python shows them like &lt;class &#39;int&#39;&gt;.)</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">TypeError: unsupported operand type(s) for -: &#39;int&#39; and &#39;str&#39;</pre><p><b>Question 3:</b> input() gave back text like "2010". Python won’t subtract text from a number.</p><p><b>Question 4:</b> Cell 4.4 wraps input() in <b>int()</b>, which turns the text "2010" into the number 2010, so the math works. With 2010 it prints <b>You are about 16</b>.</p>'
        },
        {
          label: 'Check: Pizza Planner',
          when: 'after Question 6',
          html: '<p><b>Question 5:</b> for example <b>print("Pizzas:", total_slices / 8)</b>. With 6 people and 3 slices each, total_slices is 18, so it prints 2.25.</p><p><b>Question 6:</b> you’d need <b>3</b> pizzas. Ways to round up: <b>import math</b> then <b>math.ceil(total_slices / 8)</b>, or <b>(total_slices + 7) // 8</b>. Watch out: <b>round(2.25)</b> gives 2, which is too few. That’s a bug that looks right.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Your Cell 4.1 change is pasted in (Question 1).', 'The type table (Question 2) is done.', 'Questions 3 and 4 are answered.', 'Your pizza line and Questions 5 and 6 are done.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 5,
      title: 'Decisions: Conditionals',
      key: 'u6l5',
      status: 'ready',
      q: 'How does a program choose what to do?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: If This, Then That', 6], ['Part 1: What Should I Wear?', 7], ['Part 2: True or False?', 5], ['Part 3: The Order Bug', 7], ['Part 4: Your Turn: Movie Tickets', 7], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · In Python, == means…</td><td><b>B.</b> Check whether two things are equal</td><td>A single = stores. A double == compares.</td></tr><tr><td>2 · What does print(7 &gt; 3) show?</td><td><b>A.</b> True</td><td>A comparison is a question that comes out True or False.</td></tr><tr><td>3 · In if / elif / else, how many branches run?</td><td><b>B.</b> Only the first one that is true</td><td>Python checks in order and stops at the first true one.</td></tr><tr><td>4 · The spaces at the start of a line under an if…</td><td><b>B.</b> Show which lines belong to the if</td><td>Indentation tells Python what is inside the if.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Wear and True or False',
          when: 'after Question 3',
          html: '<table><tr><th>Typed</th><th>Printed</th></tr><tr><td>20</td><td>Wear a heavy coat.</td></tr><tr><td>45</td><td>Grab a jacket.</td></tr><tr><td>60</td><td>No jacket needed.</td></tr></table><p><b>Question 2:</b> the check is <b>temp &lt; 60</b>. 60 is not less than 60, so it falls through to else. To include 60, you’d write <b>temp &lt;= 60</b>.</p><table><tr><th>Line</th><th>Result</th></tr><tr><td>7 &gt; 3</td><td>True</td></tr><tr><td>10 == 10.0</td><td>True (Python treats them as the same number)</td></tr><tr><td>"cat" == "Cat"</td><td>False (capital letters count)</td></tr><tr><td>5 != 5</td><td>False</td></tr><tr><td>18 &gt;= 18</td><td>True</td></tr></table>'
        },
        {
          label: 'Check: The Order Bug',
          when: 'after Question 5',
          html: '<p><b>Question 4:</b> 95 prints <b>C or better</b>. 95 is ≥ 70, so the first branch is true and Python never reaches the elif. “A” can never print.</p><p><b>Question 5:</b> put the most specific check first:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">if score &gt;= 90:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("A")<br>elif score &gt;= 70:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("C or better")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Below C")</pre><p>95 → A · 75 → C or better · 50 → Below C</p>'
        },
        {
          label: 'Check: Movie Tickets',
          when: 'after Question 6',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">age = int(input("How old are you? "))<br>if age &lt; 12:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Child ticket: $6")<br>elif age &gt;= 65:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Senior ticket: $8")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Adult ticket: $11")</pre><p>8 → Child ticket: $6 · 30 → Adult ticket: $11 · 70 → Senior ticket: $8. The elif has to go <b>before</b> else. Your wording can be different.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'The temperature table and Question 2 are done.', 'The True or False table is done.', 'Cell 5.3 is fixed, and Questions 4 and 5 are answered.', 'Your movie ticket code is pasted in (Question 6).', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 6,
      title: 'Repeating: Loops',
      key: 'u6l6',
      status: 'ready',
      q: 'How do you repeat something 100 times without writing it 100 times?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Do It Again', 6], ['Part 1: Count the Laps', 6], ['Part 2: Countdown', 6], ['Part 3: Three Tries', 6], ['Part 4: Stuck Forever', 5], ['Part 5: Your Turn: Play Again?', 5], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · A loop in a program…</td><td><b>A.</b> Repeats steps without writing them again</td><td>Loops are how programs repeat.</td></tr><tr><td>2 · for lap in range(5) runs how many times?</td><td><b>B.</b> 5</td><td>range(5) gives 0, 1, 2, 3, 4: five numbers.</td></tr><tr><td>3 · A while loop keeps going as long as…</td><td><b>A.</b> Its condition is True</td><td>When the condition becomes False, it stops.</td></tr><tr><td>4 · A loop that never stops is called…</td><td><b>B.</b> An infinite loop</td><td>It happens when the condition never becomes False.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Laps and Countdown',
          when: 'after Question 2',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">Lap 0<br>Lap 1<br>Lap 2<br>Lap 3<br>Lap 4<br>Race over!</pre><p><b>Question 1:</b> five times. range(5) starts at 0 because Python starts counting at 0. “Race over!” prints once because it isn’t indented, so it’s not inside the loop.</p><p><b>Question 2:</b> countdown from 5: <b>range(5, 0, -1)</b>. Even numbers: <b>range(0, 11, 2)</b>. The stop number is never included, so you need 11 to get 10.</p>'
        },
        {
          label: 'Check: Three Tries and Stuck Forever',
          when: 'after Question 5',
          html: '<p><b>Question 3:</b> the loop stops when the guess equals the password <b>or</b> when tries reaches 3. The condition uses <b>and</b>, so both parts must be True to keep going.</p><p><b>Question 4:</b> tries = tries + 1 counts each guess. Without it, tries stays 0 forever, so a wrong guesser would never be locked out.</p><p><b>Question 5:</b> count never changes, so count &lt; 5 is always True. Fix:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">count = 0<br>while count &lt; 5:<br>&nbsp;&nbsp;&nbsp;&nbsp;print(count)<br>&nbsp;&nbsp;&nbsp;&nbsp;count = count + 1</pre>'
        },
        {
          label: 'Check: Play Again',
          when: 'after Question 6',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">while again == "yes" or again == "y":</pre><p>Each side of <b>or</b> needs its own full comparison. <b>while again == "yes" or "y":</b> looks right, but it never stops: Python treats "y" by itself as True. Gemini sometimes writes that bug too.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Questions 1 and 2 are done.', 'Questions 3 and 4 are answered.', 'Cell 6.4 is fixed (Question 5).', 'Your new while line is pasted in (Question 6).', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 7,
      title: 'Collecting: Lists',
      key: 'u6l7',
      status: 'ready',
      q: 'How does a program keep track of lots of things at once?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: One Name, Many Values', 6], ['Part 1: Positions', 5], ['Part 2: Change the List', 6], ['Part 3: Loop Through It', 5], ['Part 4: One Too Far', 6], ['Part 5: Your Turn: Mini Quiz', 6], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · A list in Python is written inside…</td><td><b>B.</b> [ ]</td><td>Square brackets: ["Ava", "Ben"].</td></tr><tr><td>2 · In the list ["Ava", "Ben", "Cruz"], what is at index 1?</td><td><b>B.</b> "Ben"</td><td>Index 0 is first, so index 1 is the second item.</td></tr><tr><td>3 · .append("Dee") adds Dee…</td><td><b>B.</b> To the end of the list</td><td>append means add to the end.</td></tr><tr><td>4 · len(["a", "b", "c"]) gives…</td><td><b>B.</b> 3</td><td>len() counts items.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Positions and Changes',
          when: 'after Question 2',
          html: '<pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">Ava<br>Dee<br>4</pre><p><b>Question 1:</b> roster[4] crashes with <b>IndexError: list index out of range</b>. The positions are 0, 1, 2, 3, so there is no index 4.</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">[&#39;Ava&#39;, &#39;Cruz&#39;, &#39;Dee&#39;, &#39;Eli&#39;]<br>4</pre><p><b>Question 2:</b> Eli is added at the end, Ben is removed, so the list still has 4 items.</p>'
        },
        {
          label: 'Check: Loop Through It and One Too Far',
          when: 'after Question 4',
          html: '<p><b>Question 3:</b> a fourth “Packing granola bar” line appears and it says Packed 4 snacks. The loop didn’t change: it visits every item, however many there are.</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">IndexError: list index out of range</pre><p><b>Question 4:</b> it prints red, green, blue, then crashes when i is 3. range(len(colors) + 1) goes 0, 1, 2, 3, one past the end. Fix: <b>range(len(colors))</b>, or simply <b>for color in colors: print(color)</b>.</p>'
        },
        {
          label: 'Check: Mini Quiz',
          when: 'after Question 6',
          html: '<p><b>Question 5:</b> for example, add "What is 2 + 2? " to questions and "4" to answers. The loop didn’t change because it uses range(len(questions)), so it grows with the list. The two lists have to stay the same length and in the same order.</p><p><b>Question 6:</b> common ideas: .strip() and .lower() to ignore extra spaces and capitals, or a list of accepted answers for each question (["12", "twelve"]) checked with <b>in</b>. Explaining it in your own words is the point.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Questions 1 and 2 are done.', 'Question 3 is answered.', 'Cell 7.4 is fixed (Question 4).', 'Your quiz has a third question, and Questions 5 and 6 are answered.', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 8,
      title: 'Trace It',
      key: 'u6l8',
      status: 'ready',
      q: 'Can you beat the computer to the answer?',
      plan: [['Warm-up: Beat the Computer', 3], ['Read This First: Be the Computer', 5], ['Part 1: Warm-Up Traces', 7], ['Part 2: Harder Traces', 12], ['Part 3: Trace vs. AI (Gemini)', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Warm-Up Traces',
          when: 'after Question 3',
          html: '<table><tr><th>After line</th><th>x</th><th>y</th></tr><tr><td>x = 4</td><td>4</td><td>—</td></tr><tr><td>y = x + 3</td><td>4</td><td>7</td></tr><tr><td>x = y * 2</td><td>14</td><td>7</td></tr></table><p>Cell 8.1 prints <b>14 7</b>.</p><table><tr><th>Trip</th><th>n</th><th>total</th></tr><tr><td>1</td><td>1</td><td>1</td></tr><tr><td>2</td><td>2</td><td>3</td></tr><tr><td>3</td><td>3</td><td>6</td></tr><tr><td>4</td><td>4</td><td>10</td></tr></table><p>Cell 8.2 prints <b>10</b>. range(1, 5) is 1, 2, 3, 4. It stops before 5.</p>'
        },
        {
          label: 'Check: Harder Traces',
          when: 'after Question 6',
          html: '<table><tr><th>Trip</th><th>s</th><th>s &gt; best?</th><th>best</th></tr><tr><td>1</td><td>8</td><td>No (8 is not &gt; 8)</td><td>8</td></tr><tr><td>2</td><td>3</td><td>No</td><td>8</td></tr><tr><td>3</td><td>10</td><td>Yes</td><td>10</td></tr><tr><td>4</td><td>6</td><td>No</td><td>10</td></tr></table><p>Cell 8.3 prints <b>Best: 10</b>.</p><table><tr><th>Trip</th><th>w</th><th>len(w)</th><th>count</th><th>Prints</th></tr><tr><td>1</td><td>sun</td><td>3</td><td>0</td><td>sun 0</td></tr><tr><td>2</td><td>moon</td><td>4</td><td>1</td><td>moon 1</td></tr><tr><td>3</td><td>star</td><td>4</td><td>2</td><td>star 2</td></tr></table><p><b>Question 6:</b> it finds the biggest score. Starting best at scores[0] is safer than 0: if every score were negative, best = 0 would print 0, a score nobody got.</p>'
        },
        {
          label: 'Check: Trace vs. AI',
          when: 'after Question 8',
          html: '<p><b>Question 7:</b> Gemini usually explains this correctly. Your trace table is how you know it’s right.</p><p><b>Question 8:</b> with the print moved out of the loop, it runs once at the end and prints only <b>star 2</b>. w still holds the last word. Indentation decides what repeats.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Both trace tables in Part 1 are done and checked.', 'Both trace tables in Part 2 and Question 6 are done.', 'Questions 7 and 8 are answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 9,
      title: 'Decomposition',
      key: 'u6l9',
      status: 'ready',
      q: 'How do you tackle a problem too big to solve in one go?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Break It Down', 6], ['Part 1: Break Down a Big Problem', 7], ['Part 2: Match the Tool', 8], ['Part 3: Write Pseudocode (plus a Gemini check)', 8], ['Part 4: Meet the Project', 5], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · Decomposition means…</td><td><b>A.</b> Breaking a big problem into smaller pieces</td><td>Big problems get solved one small piece at a time.</td></tr><tr><td>2 · Pseudocode is…</td><td><b>B.</b> A plain-English plan that looks a bit like code</td><td>It’s for people, so it doesn’t have to follow Python’s rules.</td></tr><tr><td>3 · In a flowchart, a diamond shape usually means…</td><td><b>A.</b> A decision (yes or no)</td><td>Diamonds ask a question; arrows show which way to go.</td></tr><tr><td>4 · “Keep asking until the user types done” matches which Python tool?</td><td><b>B.</b> A while loop</td><td>“Until” is a clue for a while loop.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Break It Down and Match the Tool',
          when: 'after Question 2',
          html: '<p><b>Question 1 examples:</b> store the questions and answers · ask each question · check each answer and keep score · keep track of teams · show the winner at the end.</p><table><tr><th>Step</th><th>Tool(s)</th></tr><tr><td>1. Ask for the bill total</td><td>variable (with input)</td></tr><tr><td>2. How many people</td><td>variable</td></tr><tr><td>3. If great service, 20%</td><td>conditional</td></tr><tr><td>4. Record every tip</td><td>list</td></tr><tr><td>5. Until the user types done</td><td>loop (a while loop)</td></tr></table>'
        },
        {
          label: 'Check: Write Pseudocode',
          when: 'after Question 4',
          html: '<p>One good version:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">1. Pick a random number from 1 to 20 and remember it.<br>2. Set guesses used to 0.<br>3. Repeat until the player is right or has used 5 guesses:<br>4.&nbsp;&nbsp;&nbsp;&nbsp; Ask the player for a guess and add 1 to guesses used.<br>5.&nbsp;&nbsp;&nbsp;&nbsp; If the guess is right, say "You got it!"<br>6.&nbsp;&nbsp;&nbsp;&nbsp; Otherwise, if the guess is too low, say "Higher."<br>7.&nbsp;&nbsp;&nbsp;&nbsp; Otherwise, say "Lower."<br>8. If they never got it, show the number.</pre><p>Commonly missed: counting the guesses, stopping after a correct guess, and what happens after 5 wrong guesses.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'The trivia night sub-problems (Question 1) are done.', 'The match-the-tool table (Question 2) is done.', 'Your pseudocode and Question 4 are done.', 'Your project guide is open, and Question 5 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.']
    },
    {
      n: 10,
      title: 'Project Workshop: Pick and Plan',
      key: 'u6l10',
      status: 'ready',
      q: 'What would you actually use?',
      plan: [['Warm-up: What Would You Use?', 3], ['Read This First: Requirements and Scope', 4], ['Part 1: Choose Your Tool', 7], ['Part 2: Match the Requirements', 7], ['Part 3: The Plan', 10], ['Part 4: Plan Check (Gemini)', 7], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: A Strong Plan',
          when: 'after Question 5',
          html: '<p>Compare your plan to this example for a budget calculator:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">1. Ask the user for their weekly budget and remember it.<br>2. Start a total at 0 and an empty list of expenses.<br>3. Repeat until the user types done:<br>4.&nbsp;&nbsp;&nbsp;&nbsp; Ask for the name of an expense.<br>5.&nbsp;&nbsp;&nbsp;&nbsp; Ask for its cost, add it to the total and add the name to the list.<br>6. Show every expense in the list.<br>7. If the total is more than the budget, say how much they are over.<br>8. Otherwise, say how much they have left.</pre><p>Notice: every step is an action, the repeat says <b>until</b> what, the decision says <b>if</b> what, and nothing is written in Python. Things that could trip it up: a word typed as a cost, a negative cost, typing done right away.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Project Guide Part 1, Steps 1 to 4, are done.', 'Questions 2 to 5 are answered.', 'The check is done.', 'The Think about it question is answered.']
    },
    {
      n: 11,
      title: 'Prompting for Code',
      key: 'u6l11',
      status: 'ready',
      q: 'How do you tell an AI exactly what you want built?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Prompts Are Specifications', 5], ['Part 1: Weak Prompt vs. Strong Prompt (Gemini)', 12], ['Part 2: Fix This Prompt', 6], ['Part 3: Project: Your First Prompts', 11], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · A constraint in a prompt is…</td><td><b>A.</b> A limit or rule you set</td><td>“Use a for loop” and “keep it under 30 lines” are constraints.</td></tr><tr><td>2 · Which prompt will probably get better code?</td><td><b>B.</b> Make a Python quiz game with 3 questions in a list, a for loop and a score at the end</td><td>Specific prompts leave less to guessing.</td></tr><tr><td>3 · If Gemini’s first code isn’t what you wanted, you should…</td><td><b>B.</b> Change your prompt and try again</td><td>That’s iterating.</td></tr><tr><td>4 · AI-written code…</td><td><b>B.</b> Can look right but still have bugs</td><td>That’s why you read and test everything.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Weak vs. Strong',
          when: 'after Question 2',
          html: '<p>Results vary, but the weak prompt usually gets a longer program with things you didn’t ask for (functions, error handling, f-strings, a menu) and choices Gemini guessed (what tip percent? split the bill?). The strong prompt usually gets a short program you can read line by line.</p><p><b>Question 2:</b> the parts that matter most are usually the <b>exact inputs and outputs</b>, the <b>tools to use</b> (only what you’ve learned) and the <b>limits</b> (under 20 lines, no extra features).</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'The comparison table and Question 2 are done.', 'Your rewritten prompt (Question 3) is done.', 'Your project notebook is shared and linked, and Tries 1 and 2 are in the Prompt Log.', 'The checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      gems: ['promptcoach']
    },
    {
      n: 12,
      title: 'Project Workshop: First Version',
      key: 'u6l12',
      status: 'ready',
      q: 'Does the code do what we asked?',
      plan: [['Warm-up: Read Before You Trust', 3], ['Read This First: Code Review', 4], ['Part 1: Get Your First Version (Gemini)', 10], ['Part 2: Code Review', 12], ['Part 3: Write Your Comments', 10], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Code Review',
          when: 'after Question 5',
          html: '<p><b>Question 1:</b> it adds 1 to the score and stores the new number back in score. That’s how a program keeps count.</p><p>Lines students most often can’t explain in Gemini’s code: <b>.strip()</b> and <b>.lower()</b> (clean up typing), <b>f"..."</b> strings (put variables inside text), <b>try / except</b> (catch errors), <b>def</b> (functions), <b>import random</b>. If yours has these, you need to be able to explain them, or ask Gemini to rewrite the code without them.</p><p><b>Question 5:</b> differences are normal. Keep Gemini’s version only if it still does what your user needs and you understand it.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Try 3 is logged and the requirement table (Question 2) is done.', 'Questions 3 to 5 are answered.', 'Your comments are in the notebook, and Part 3 Question 2 of the Project Guide is done.', 'The check is done.', 'The Think about it question is answered.']
    },
    {
      n: 13,
      title: 'Testing',
      key: 'u6l13',
      status: 'ready',
      q: 'How do you know a program really works?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Try to Break It', 5], ['Part 1: Test the Tip Splitter', 14], ['Part 2: Guard Against It', 6], ['Part 3: Project: Start Your Test Log', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · Testing a program means…</td><td><b>A.</b> Running it with different inputs to check it works</td><td>You only know it works by trying it.</td></tr><tr><td>2 · An edge case is…</td><td><b>B.</b> An input at the extreme, like 0 or an empty list</td><td>Edges are where programs usually break.</td></tr><tr><td>3 · You should write the expected output…</td><td><b>A.</b> Before you run the test</td><td>Otherwise you just copy whatever happened.</td></tr><tr><td>4 · If the actual output doesn’t match the expected output…</td><td><b>B.</b> There’s a bug (or your expectation was wrong)</td><td>Either way, you learned something.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Tip Splitter Tests',
          when: 'after Question 2',
          html: '<table><tr><th>#</th><th>Typed</th><th>Actual output</th><th>Pass?</th></tr><tr><td>1</td><td>50, 2</td><td>Tip: 9.0 · Each person pays: 29.5</td><td>Pass</td></tr><tr><td>2</td><td>100, 4</td><td>Tip: 18.0 · Each person pays: 29.5</td><td>Pass</td></tr><tr><td>3</td><td>50, 0</td><td>Crashes: ZeroDivisionError</td><td>Fail</td></tr><tr><td>4</td><td>50, two</td><td>Crashes: ValueError (int() can’t read “two”)</td><td>Fail</td></tr><tr><td>5</td><td>Your choice</td><td>Ideas: a negative bill gives a negative payment; bill 0 gives 0.0</td><td> </td></tr></table><p><b>Question 3 (sample fix):</b></p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">bill = float(input("Bill total: $"))<br>people = int(input("How many people? "))<br>if people &lt; 1:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("You need at least 1 person.")<br>else:<br>&nbsp;&nbsp;&nbsp;&nbsp;tip = bill * 0.18<br>&nbsp;&nbsp;&nbsp;&nbsp;each = (bill + tip) / people<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Tip:", round(tip, 2))<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Each person pays:", round(each, 2))</pre><p>Test 3 now prints the message instead of crashing. Test 4 still crashes: that’s tomorrow’s bug.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'The tip splitter test table and Question 2 are done.', 'Your guard code is pasted in (Question 3).', 'Tests 1 to 3 are in your Project Guide test log, and Question 4 is answered.', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 14,
      title: 'Debugging',
      key: 'u6l14',
      status: 'ready',
      q: 'What do you do when the AI’s fix is wrong?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Read the Error', 5], ['Part 1: Bug Hunt', 12], ['Part 2: The AI Fix Trap', 9], ['Part 3: Project: Bug Log', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · The most useful part of a Python error message is usually…</td><td><b>B.</b> The last line, plus the line number</td><td>The last line names the error type and what went wrong.</td></tr><tr><td>2 · A syntax error means…</td><td><b>A.</b> The code breaks Python’s grammar rules</td><td>Like a missing colon or quote.</td></tr><tr><td>3 · A logic error…</td><td><b>B.</b> Runs, but gives the wrong result</td><td>That’s why you need tests.</td></tr><tr><td>4 · After you fix a bug, you should…</td><td><b>A.</b> Re-run all your tests</td><td>A fix can break something that used to work.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Bug Hunt',
          when: 'after Question 1',
          html: '<table><tr><th>Cell</th><th>What went wrong</th><th>Type</th><th>Fix</th></tr><tr><td>14.1</td><td>SyntaxError: expected a colon (Python may also say “invalid syntax”)</td><td>Syntax</td><td>Add a colon: if points &gt; 20:</td></tr><tr><td>14.2</td><td>Average printed 33.33… instead of 90.0, then TypeError: can only concatenate str (not "int") to str</td><td>Logic, then a TypeError</td><td>total = total + s (not total = s), and str(len(scores)) or a comma in print</td></tr><tr><td>14.3</td><td>Printed 2, but 95, 90 and 100 are all 90 or above, so it should be 3</td><td>Logic</td><td>Use &gt;= 90 instead of &gt; 90</td></tr></table><p>Notice that 14.2 and 14.3 ran without a crash at first. Only checking the answer caught them.</p>'
        },
        {
          label: 'Check: The AI Fix Trap',
          when: 'after Question 3',
          html: '<p><b>Question 2:</b> no crash. With bill 50 and people “two,” it quietly sets people to 1 and says one person pays the whole 59.0.</p><p><b>Question 3:</b> the new bug: a typo silently gives a wrong answer, and the user never finds out. That’s worse than a crash, because nobody notices. Better: tell the user and ask again, for example:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">people = input("How many people? ")<br>while not people.isdigit():<br>&nbsp;&nbsp;&nbsp;&nbsp;people = input("Please type a number: ")<br>people = int(people)</pre><p>The lesson: “it doesn’t crash anymore” is not the same as “it works.” Check every AI fix against what the user needs.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'All three bug hunts are fixed, and the table (Question 1) is done.', 'Questions 2 and 3 are answered.', 'Your Bug Log has at least one bug, and Question 4 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 15,
      title: 'Good Code Habits',
      key: 'u6l15',
      status: 'ready',
      q: 'Would someone else understand your code?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Read This First: Code Is for People Too', 5], ['Part 1: Clean It Up', 9], ['Part 2: What or Why?', 5], ['Part 3: Peer Review (with another pair)', 10], ['Part 4: Polish Your Own', 5], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · Python variable names usually look like…</td><td><b>B.</b> total_score</td><td>Lowercase with underscores is the Python convention (called snake_case).</td></tr><tr><td>2 · How many spaces does Python code usually indent?</td><td><b>B.</b> 4</td><td>4 spaces is the standard.</td></tr><tr><td>3 · A good comment explains…</td><td><b>A.</b> Why the code does something</td><td>The code already shows what. The comment shows why.</td></tr><tr><td>4 · In a peer review, “looks good” is…</td><td><b>B.</b> Not specific enough to help</td><td>Give one specific suggestion.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Clean It Up',
          when: 'after Question 3',
          html: '<p><b>Question 1:</b> it collects items until you type done, then lists them and counts them, like a shopping list.</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px"># shopping list: collect items until the user is finished<br>items = []<br>item = input("Item (or done): ")<br># keep asking so the user can add as many items as they need<br>while item != "done":<br>&nbsp;&nbsp;&nbsp;&nbsp;items.append(item)<br>&nbsp;&nbsp;&nbsp;&nbsp;item = input("Item (or done): ")<br># show the whole list so the user can check it before shopping<br>for item in items:<br>&nbsp;&nbsp;&nbsp;&nbsp;print("-", item)<br>print(len(items), "items")</pre><p><b>Question 3:</b> WHAT · WHY · WHAT · WHY.</p>'
        }
      ],
      finish: ['The warm-up table is filled in.', 'Cell 15.1 is cleaned up (Questions 1 and 2).', 'The WHAT or WHY table is done.', 'Your peer review is shared (Question 4).', 'Your own code is polished (Question 5).', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 16,
      title: 'Add a Feature by Hand',
      key: 'u6l16',
      status: 'ready',
      q: 'Can you improve it without asking AI?',
      plan: [['Warm-up: Small Enough to Finish', 3], ['Read This First: Extend, Don’t Rebuild', 4], ['Part 1: Practice Feature', 8], ['Part 2: Your Feature (no AI)', 18], ['Part 3: Test It All', 5], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Practice Feature',
          when: 'after Question 2',
          html: '<p>Add this after the score line (your wording can differ):</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">if score == len(questions):<br>&nbsp;&nbsp;&nbsp;&nbsp;print("Perfect score!")</pre><p>Using <b>len(questions)</b> instead of 3 means the feature still works if someone adds a question later. It goes after the loop and isn’t indented under it, so it runs once, at the end.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Your practice feature (Question 2) works.', 'Your project feature is added, and Part 6 of the Project Guide is filled in.', 'Questions 3 and 4 are answered.', 'The check is done.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 17,
      title: 'Comparing Algorithms',
      key: 'u6l17',
      status: 'ready',
      q: 'Why is one way of solving it so much faster?',
      plan: [['Warm-up: Guess Before You Know', 4], ['Part 1: Guess My Number', 8], ['Read This First: Two Ways to Search', 6], ['Part 2: Race the Algorithms', 10], ['Part 3: Which Would You Choose?', 8], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Guess Before You Know',
          when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr><tr><td>1 · Efficiency is about…</td><td><b>A.</b> How many steps, or how much time or memory, an algorithm needs</td><td>Faster or smaller is more efficient.</td></tr><tr><td>2 · Linear search checks items…</td><td><b>A.</b> One at a time, in order</td><td>Simple but slow on big lists.</td></tr><tr><td>3 · Binary search only works if the data is…</td><td><b>B.</b> Sorted</td><td>It relies on knowing which half to throw away.</td></tr><tr><td>4 · About how many guesses does binary search need for 1 to 1,000,000?</td><td><b>A.</b> About 20</td><td>Each guess cuts the possibilities in half.</td></tr></table><p>Look at your “how sure” numbers. Were you most sure about the ones you got right?</p>'
        },
        {
          label: 'Check: Race the Algorithms',
          when: 'after Question 3',
          html: '<table><tr><th>Secret</th><th>Linear</th><th>Binary</th></tr><tr><td>1</td><td>1</td><td>6</td></tr><tr><td>50</td><td>50</td><td>1</td></tr><tr><td>73</td><td>73</td><td>6</td></tr><tr><td>100</td><td>100</td><td>7</td></tr></table><p><b>Question 3:</b> linear search’s best case is 1 (found on the first try). Yes, binary search was slower for 1: 6 guesses instead of 1. But its worst case for 1 to 100 is only <b>7</b>, while linear’s worst case is 100.</p>'
        },
        {
          label: 'Check: Which Would You Choose?',
          when: 'after Question 5',
          html: '<p><b>Question 4:</b> 10 friends in no order: <b>linear</b> (not sorted, and tiny anyway). Dictionary: <b>binary</b> (sorted and huge, about 17 checks instead of up to 100,000). Shuffled playlist: <b>linear</b> (not sorted, and sorting it first would take more work than searching).</p><p><b>Question 5:</b> common tradeoffs: memory used, how hard it is to write and get right, whether the data has to be sorted first, and how easy it is for someone else to read.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'The warm-up table is filled in.', 'The race table and Question 3 are done.', 'The choose table and Question 5 are done.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'],
      links: [['Open the Unit 6 Practice Notebook', 'https://colab.research.google.com/drive/1idh3kUE67e3L3V_BCA-NwrF0fK0EhWrE', 'First time: File, then Save a copy in Drive. After that, open your own copy.']]
    },
    {
      n: 18,
      title: 'Project Workshop: Test Log and Polish',
      key: 'u6l18',
      status: 'ready',
      q: 'Is it ready to show someone else?',
      plan: [['Warm-up: Our Riskiest Part', 3], ['Read This First: Ready to Show', 3], ['Part 1: Finish the Test Log', 10], ['Part 2: Break Their Tool (with another pair)', 10], ['Part 3: Fix and Polish', 11], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Ready for Demo Day',
          when: 'after Question 4',
          html: '<p>A strong test log row looks like this:</p><table><tr><th>#</th><th>Type</th><th>Typed</th><th>Expected</th><th>Actual</th><th>Pass?</th></tr><tr><td>4</td><td>Wrong input</td><td>“ten” for the number of grades</td><td>Asks again for a number</td><td>Asked “Please type a number”</td><td>Pass</td></tr></table><p>A strong bug log row says exactly what changed: “Line 6: changed &gt; to &gt;= so a score of exactly 90 counts. Re-ran tests 1 to 5, all pass.” Not just “fixed it.”</p><p>If your tool never failed a test, you didn’t try hard enough to break it. Try 0, a blank answer, a huge number and a word.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Part 4 of the Project Guide is finished (Question 2).', 'You tested another pair’s tool (Question 3).', 'Your fixes are logged in Part 5, and Question 4 is answered.', 'The check is done.', 'The Think about it question is answered.']
    },
    {
      n: 19,
      title: 'Demo Prep',
      key: 'u6l19',
      status: 'ready',
      q: 'Can you explain your code without reading it word for word?',
      plan: [['Warm-up: Explain It to a Friend', 4], ['Read This First: The Two-Minute Demo', 3], ['Part 1: Plan the Demo', 10], ['Part 2: Rehearse', 12], ['Part 3: Practice Questions (with another pair)', 10], ['Wrap Up', 3]],
      checks: [
        {
          label: 'Check: Explaining Code',
          when: 'after Question 3',
          html: '<p>Reading code aloud sounds like: “for i in range len questions colon…” Explaining it sounds like this:</p><pre style="white-space:pre-wrap;background:#f3f3f3;padding:8px;border-radius:6px;font-size:13px">for i in range(len(questions)):<br>&nbsp;&nbsp;&nbsp;&nbsp;guess = input(questions[i])</pre><p>“This loop goes through our questions one at a time. For each one, it shows the question and saves what the player types. We used range(len(questions)) so it still works if we add more questions. At first it went one past the end of the list and crashed, so we fixed the range.”</p><p>Notice: what it does, why it’s there, and one thing that went wrong. That’s exactly what the rubric looks for.</p>'
        }
      ],
      finish: ['Question 1 is answered.', 'Part 7 of the Project Guide is filled in (Question 2).', 'You rehearsed at least twice and logged your times.', 'Question 3 is answered.', 'The check is done.', 'The Think about it question is answered.']
    },
    {
      n: 20,
      title: 'Demo Day: Tool Showcase',
      key: 'u6l20',
      status: 'teacher',
      q: 'What did you build, and what did you learn about working with AI?',
      plan: [['Warm-up: Final Check', 3], ['Part 1: Demos and Audience Notes', 30], ['Part 2: Final Reflection', 7], ['Wrap Up', 3]],
      checks: [],
      finish: ['Question 1 is answered.', 'You took notes on three demos (Question 2).', 'The Final Reflection in the Project Guide is done, and Question 3 is answered.', 'One partner clicked Turn in on the Project Guide in Google Classroom.']
    }
  ]
});
