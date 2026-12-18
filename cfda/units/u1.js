// Unit 1. Loaded by index.html after course.js. Edit this file to change Unit 1.
// Shared settings (SCRIPT_URL, STATUS_URL, GEMS) live in course.js.

COURSE.units.push({
  n: 1,
  title: 'AI Foundations',
  question: 'How does AI “think,” and when should we trust it?',
  colors: { main: '#5B3FA0', light: '#EEE8F8', dark: '#1F2A44' },
  blurb: 'Find out how AI actually learns, build and break an AI of your own, audit Gemini, and decide for yourself when AI can be trusted.',
  project: {
    key: 'u1project',
    title: 'AI Field Test Project Guide',
    text: 'One shared file for your whole group (up to 4 people). One person clicks first and types in up to 3 teammates’ emails. After that, teammates click the same button to open the group’s file.'
  },
  lessons: [
    {
      n: 1, title: 'Rules or Learning?', key: 'u1l1', status: 'ready',
      q: 'How does a computer know anything at all?',
      plan: [
        ['Warm-up: AI or Not?', 3], ['Read This First + Key Words', 5], ['Part 1: Write the Rules', 10],
        ['Part 2: You Are the AI (Blorp and Zib)', 10], ['Part 3: Sort It Out', 5],
        ['Part 4: What I Believe About AI (on your own)', 6], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Blorp', when: 'after Question 3',
          html: '<p><b>The pattern: Blorps are round.</b></p>' +
            '<table><tr><th>Item</th><th>Answer</th></tr>' +
            '<tr><td>plate</td><td>Blorp</td></tr><tr><td>sun</td><td>Blorp</td></tr>' +
            '<tr><td>dice</td><td>Not</td></tr><tr><td>cookie</td><td>Blorp</td></tr>' +
            '<tr><td>TV</td><td>Not</td></tr><tr><td>frisbee</td><td>Blorp</td></tr>' +
            '<tr><td>envelope</td><td>Not</td></tr>' +
            '<tr><td>egg</td><td>Could go either way. It’s almost round, so a <b>low confidence</b> number was the smart answer.</td></tr></table>'
        },
        {
          label: 'Check: Zib', when: 'after you lock in your Zib labels',
          html: '<p><b>A Zib is any fruit.</b></p>' +
            '<table><tr><th>Item</th><th>Answer</th></tr>' +
            '<tr><td>banana</td><td>Zib</td></tr><tr><td>fire truck</td><td>Not</td></tr>' +
            '<tr><td>green apple</td><td>Zib</td></tr><tr><td>stop sign</td><td>Not</td></tr></table>' +
            '<p>Did you say “red things”? You didn’t make a mistake. The <b>examples</b> did. Every Zib you saw happened to be red, ' +
            'and you never saw a yellow fruit or a red thing that wasn’t a fruit. AI has this exact problem: when the examples are ' +
            'limited or one-sided, it learns the wrong pattern. Now answer Question 5.</p>'
        },
        {
          label: 'Check: Sort It Out', when: 'after your Part 3 table is finished',
          html: '<table><tr><th>Technology</th><th>Answer</th><th>Why</th></tr>' +
            '<tr><td>Calculator</td><td>Rule-based</td><td>Math rules never change. No examples needed.</td></tr>' +
            '<tr><td>Basic thermostat</td><td>Rule-based</td><td>IF/THEN temperature rules. (Some “smart” thermostats also learn your schedule.)</td></tr>' +
            '<tr><td>Netflix recommendations</td><td>Learned</td><td>Learns from what millions of people watched.</td></tr>' +
            '<tr><td>Face ID</td><td>Learned</td><td>Trained on huge numbers of face images.</td></tr>' +
            '<tr><td>Spell check</td><td>Both</td><td>Classic spell check compares words to a dictionary (rules). Modern autocorrect also learns from typing.</td></tr>' +
            '<tr><td>Gemini</td><td>Learned</td><td>Learned language patterns from enormous amounts of text.</td></tr></table>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including Part 4 on your own.',
        'All three checks are done, with notes added where you missed something.',
        'Question 13 (Think about it) is answered.',
        'Done early? Do the “Done Early?” challenge at the end of your guide.'
      ]
    },
    {
      n: 2, title: 'How Machines Learn', key: 'u1l2', status: 'ready',
      q: 'What actually happens when an AI “learns”?',
      plan: [
        ['Warm-up: Remember Zib?', 3], ['Read This First + Key Words', 5], ['Part 1: Be the Spam Filter', 11],
        ['Part 2: Score Your Model', 5], ['Part 3: Meet the Memorizer', 3],
        ['Part 4: Test a Real AI (Quick, Draw!)', 10], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Test labels', when: 'after all 8 test messages have a label and a confidence number',
          html: '<table><tr><th>Message</th><th>Correct label</th><th>Why</th></tr>' +
            '<tr><td>A · WINNER! Claim your FREE prize</td><td>Spam</td><td>All caps, “FREE,” prize, rush.</td></tr>' +
            '<tr><td>B · Send me the notes from class?</td><td>Not spam</td><td>A normal question from a classmate.</td></tr>' +
            '<tr><td>C · Library book due tomorrow</td><td>Not spam</td><td>A real reminder. No link, no prize.</td></tr>' +
            '<tr><td>D · Act fast: 90% off designer shoes</td><td>Spam</td><td>Rush plus a deal that’s too good.</td></tr>' +
            '<tr><td>E · Congrats on making the team!</td><td>Not spam</td><td><b>Tricky.</b> “Congrats” and “!” look like spam clues, but it’s a real message.</td></tr>' +
            '<tr><td>F · Netflix payment failed (netf1ix link)</td><td>Spam</td><td><b>Tricky.</b> Sounds official, but the link is misspelled. This is phishing.</td></tr>' +
            '<tr><td>G · FREE pizza in the cafeteria</td><td>Not spam</td><td><b>Tricky.</b> “FREE” and “first 50” look like spam, but it’s a school announcement.</td></tr>' +
            '<tr><td>H · Grandma: Happy birthday sweetie!!</td><td>Not spam</td><td>Someone who knows you.</td></tr></table>' +
            '<p>Most groups get <b>5 or 6 out of 8</b>. Messages E, F and G fool a lot of models, because simple patterns like “has FREE” or “has a link” don’t always work. ' +
            'Now fill in the scoring table and answer Questions 3 to 5.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including the Quick, Draw! table.',
        'The Test labels check is done and your scoring table is filled in.',
        'Question 9 (Think about it) is answered.',
        'Done early? Do the “Done Early?” challenge at the end of your guide.'
      ]
    },
    {
      n: 3, title: 'Bias In, Bias Out', key: 'u1l3', status: 'ready',
      q: 'Where do AI mistakes come from?',
      plan: [
        ['Warm-up: What Does a Shoe Look Like?', 4], ['Read This First + Key Words', 7], ['Part 1: Dataset Detectives', 14],
        ['Part 2: Edge Case Hunt (your project)', 10], ['Part 3: Whose Job Is It?', 4], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Dataset Detectives', when: 'after all four cases and Question 2 are filled in',
          html: '<p>Your wording can be different. Look for the same big ideas.</p>' +
            '<table><tr><th>Case</th><th>Who or what is missing</th><th>Who it might fail</th><th>Data that would fix it</th></tr>' +
            '<tr><td>A · Voice assistant</td><td>Kids, teens, older adults, other regions and accents</td><td>Kids, older adults, people with accents</td><td>Recordings from every age, region and accent</td></tr>' +
            '<tr><td>B · Skin-check app</td><td>Darker skin (only about 10% of the photos)</td><td>People with darker skin. It might miss a serious problem.</td><td>Many more photos of every skin tone, checked by doctors</td></tr>' +
            '<tr><td>C · Produce scanner</td><td>Other stores, other lighting, bagged produce</td><td>Shoppers at stores with different lights</td><td>Photos from many stores, lighting and angles</td></tr>' +
            '<tr><td>D · Pedestrian detector</td><td>Night, rain, snow, fog; narrow streets; wheelchairs, strollers, bikes</td><td>People crossing at night or in bad weather</td><td>Video in every weather and time of day, with all kinds of people</td></tr></table>' +
            '<p>For Question 2, there’s no single right answer. Many people pick <b>D</b> (someone could be hit by a car) or <b>B</b> (a missed health problem). What matters is your reason.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including 6 edge cases with 2 stars.',
        'The Dataset Detectives check is done, with notes added where you missed something.',
        'You talked about Questions 6 and 7 with your partner, then each wrote your own answers.',
        'Question 8 (Think about it) is answered.',
        'Done early? Do the “Done Early?” challenge at the end of your guide.'
      ]
    },
    {
      n: 4, title: 'Build It: Train an AI', key: 'u1l4', status: 'ready',
      q: 'Can I teach a computer to recognize something?',
      plan: [
        ['Warm-up: How Many Pictures Does It Take?', 3], ['Read This First: How to Train an AI', 7], ['Part 1: Quick Model (10 samples)', 9],
        ['Part 2: Better Model (50+ varied samples)', 15], ['Part 3: Save It and Use the Help', 4], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: How Many Pictures?', when: 'after Read This First',
          html: '<p>There’s no exact right number. A strong answer says about <b>50 or more</b> of each, and that the pictures should show ' +
            '<b>different hands, angles and backgrounds</b>. Variety matters as much as the number, so the AI learns the hand sign and not the room.</p>' +
            '<p>Remember the huskies and wolves: when every wolf photo had snow behind it, the model learned “snow = wolf.”</p>'
        },
        {
          label: 'Check: Quick Model', when: 'after your quick-model table and Question 2',
          html: '<p>Your results will be different, but most quick models look something like this:</p>' +
            '<table><tr><th>Test</th><th>Typical result</th><th>Why</th></tr>' +
            '<tr><td>1 · Normal</td><td>Pass, usually with high confidence</td><td>It looks just like the training samples.</td></tr>' +
            '<tr><td>2 · New person</td><td>Often fails or drops in confidence</td><td>The model learned one person’s hand or grip.</td></tr>' +
            '<tr><td>3 · New angle</td><td>Mixed</td><td>It only saw one view.</td></tr>' +
            '<tr><td>4 · New place</td><td>Often fails</td><td>The model learned the background along with the object.</td></tr></table>' +
            '<p><b>A strong Question 2:</b> “Our quick model failed tests 2 and 4 because its samples only showed one person’s hand in front of one wall, so it learned the hand and the wall instead of the sign.”</p>'
        },
        {
          label: 'Check: Help Pages', when: 'after Question 5',
          html: '<p><b>Question 5:</b> No. Teachable Machine trains right in your browser, so the pictures stay on your Chromebook. ' +
            'If you save the project to Google Drive, it’s saved in <b>your own</b> Drive. Any answer with a link to a Teachable Machine or Google page counts.</p>' +
            '<p><b>Question 6</b> can be any real tip with a source, like how to open a saved project or delete a sample.</p>'
        }
      ],
      finish: [
        'Both results tables and Questions 1 to 6 are filled in.',
        'Project Guide Steps 1 and 2 are filled in, with a screenshot of your model working.',
        'Your Teachable Machine project is saved to Google Drive. You need it in Lesson 5.',
        'All three checks are done, and the Think about it question is answered.'
      ]
    },
    {
      n: 5, title: 'Break It: Stress-Test Your AI', key: 'u1l5', status: 'ready',
      q: 'How do we find out where an AI fails?',
      plan: [
        ['Warm-up: Predict the Break (open your saved project)', 3], ['Read This First: How to Test an AI', 6], ['Part 1: Run Your Test Log (Project Guide)', 14],
        ['Part 2: Fix It and Retest', 8], ['Part 3: Rules vs. Learning', 8], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Fix It', when: 'after Question 3',
          html: '<p>The best fix matches the <b>pattern</b> in your failures.</p>' +
            '<table><tr><th>If most failures…</th><th>Best fix</th></tr>' +
            '<tr><td>Happened in one situation (dim light, one spot, one person’s hand)</td><td><b>Add</b> new samples of that situation</td></tr>' +
            '<tr><td>Mixed up the same two classes</td><td><b>Remove</b> blurry or wrong samples</td></tr>' +
            '<tr><td>Guessed one class far too often</td><td><b>Balance</b> the number of samples in each class</td></tr>' +
            '<tr><td>Guessed even when nothing was there</td><td><b>Add “Nothing”</b> as its own class</td></tr></table>' +
            '<p><b>A strong Question 3:</b> “We chose Add, because 4 of our 5 failures happened in the dim corner, so we recorded new samples there. We didn’t choose Balance because our classes already had about 60 samples each.”</p>'
        },
        {
          label: 'Check: Rules', when: 'after your rules and Question 4',
          html: '<p>Strong rules are things a computer could actually check. For rock-paper-scissors:</p>' +
            '<p>“IF no fingers are straight THEN rock. IF all five fingers are straight THEN paper. IF exactly two fingers are straight and spread apart THEN scissors.”</p>' +
            '<p>Rules like “IF it looks like a fist” don’t count, because a computer can’t check “looks like.” ' +
            'Rules usually get the normal cases right and break on partly hidden hands, odd angles or new objects. ' +
            'For Question 7, either choice earns full credit if you give a clear reason and a situation where the other version would win.</p>'
        }
      ],
      finish: [
        'Your group’s Project Guide test log has at least 10 tests, each changing only one thing.',
        'Project Guide Questions 1 to 7 are answered, and you retrained and reran 3 failed tests.',
        'Questions 1 to 4 in this guide are answered, and both checks are done.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 6, title: 'How Generative AI Works', key: 'u1l6', status: 'ready',
      q: 'How does Gemini write sentences?', gems: ['nextword'],
      plan: [
        ['Warm-up: Finish the Sentence', 4], ['Read This First: How Gemini Writes', 8], ['Part 1: Be the Language Model', 12],
        ['Part 2: Next Word Lab (Gemini)', 12], ['Part 3: Two Kinds of AI', 5], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: Finish the Sentence', when: 'after Read This First',
          html: '<table><tr><th>Start of the sentence</th><th>Most people say</th></tr>' +
            '<tr><td>Peanut butter and…</td><td>jelly</td></tr><tr><td>Happy birthday to…</td><td>you</td></tr>' +
            '<tr><td>The first U.S. president was…</td><td>George (Washington)</td></tr>' +
            '<tr><td>My favorite food is…</td><td>Anything! Everyone’s answer is different.</td></tr></table>' +
            '<p><b>Question 1:</b> The last one is hardest because there’s no single word that usually comes next. The others are phrases you’ve heard so many times that only one word fits. That’s exactly how an LLM predicts: it picks what usually comes next.</p>'
        },
        {
          label: 'Check: Next-Word Table', when: 'after your sentences and Questions 2 and 3',
          html: '<table><tr><th>Word</th><th>Words that come next</th></tr>' +
            '<tr><td>is</td><td>the (6)</td></tr><tr><td>the</td><td>capital (3), biggest (3)</td></tr>' +
            '<tr><td>capital</td><td>of (3)</td></tr><tr><td>biggest</td><td>city (3)</td></tr><tr><td>city</td><td>in (3)</td></tr>' +
            '<tr><td>of</td><td>indiana (1), illinois (1), michigan (1)</td></tr><tr><td>in</td><td>illinois (1), indiana (1), michigan (1)</td></tr></table>' +
            '<p>Your model can write 30 different sentences, but only the 6 in the training data are true. A sentence like “chicago is the capital of michigan” is perfectly grammatical and completely false.</p>' +
            '<p><b>Big idea for Questions 2 and 3:</b> the model only knows which word usually comes next, not which city goes with which state. Sounding right comes from patterns. Being right comes from facts.</p>'
        },
        {
          label: 'Check: Two Kinds of AI', when: 'after the comparison table',
          html: '<table><tr><th></th><th>Teachable Machine</th><th>Gemini</th></tr>' +
            '<tr><td>What goes in?</td><td>A webcam picture</td><td>Text you type (a prompt)</td></tr>' +
            '<tr><td>What comes out?</td><td>One of your classes, with a confidence</td><td>New text, one token at a time</td></tr>' +
            '<tr><td>What did it learn from?</td><td>About 50 samples per class that you recorded</td><td>A huge amount of text from books and the web</td></tr>' +
            '<tr><td>How does it fail?</td><td>Picks the wrong class, sometimes very confidently</td><td>Writes something that sounds right but isn’t true</td></tr>' +
            '<tr><td>Can it take in more than one kind of input?</td><td>No. Only webcam pictures like the ones it was trained on</td><td>Yes. It’s <b>multimodal</b>: text, pictures, files and sound</td></tr></table>' +
            '<p><b>Question 5:</b> Both learned patterns from examples (training data), and neither one actually understands what it’s doing.</p>'
        }
      ],
      finish: [
        'The next-word table, 3 sentences, Tables A and B, and the comparison table are filled in.',
        'Questions 1 to 5 are answered, and all three checks are done.',
        'Question 4 uses the word “predict.”',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 7, title: 'Talking to Machines', key: 'u1l7', status: 'ready',
      q: 'How do I get better answers from AI?', gems: ['promptcoach'],
      plan: [
        ['Warm-up: What’s Missing?', 4], ['Read This First: Four Parts of a Strong Prompt', 7], ['Part 1: Prompt Makeover (Gemini)', 12],
        ['Part 2: Prompt Coach', 8], ['Part 3: Does It Meet Your Need?', 4], ['Part 4: Beyond Words (Gemini)', 6], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: What’s Missing?', when: 'after Read This First',
          html: '<p>Any 3 of these make a strong answer: the student’s <b>age or grade</b>, their <b>sport or goal</b>, their <b>fitness level</b>, ' +
            '<b>how much time</b> they have, <b>how many days a week</b>, what <b>equipment</b> they have, <b>where</b> they’ll work out, and any <b>injuries</b> to avoid.</p>' +
            '<p>Without these, Gemini predicts the most average answer: a generic plan that fits nobody in particular.</p>'
        },
        {
          label: 'Check: Prompt Makeover', when: 'after both makeovers and Question 2',
          html: '<p>Your prompts will be different. Compare yours with these. Each one has a task, context, a role and an example of the format.</p>' +
            '<p><b>Prompt A:</b> “Act as a patient biology tutor. I’m in 10th grade and I have a test on cell parts on Friday. I keep mixing up the mitochondria and the chloroplast. ' +
            'Make 10 practice questions. Format each one like: question, 4 choices, then the answer at the end.”</p>' +
            '<p><b>Prompt B:</b> “Act as a polite, professional student. Write a short email to my history teacher asking for one extra day on my project because I was absent Tuesday. ' +
            'Keep it under 80 words. Start with ‘Hi Mr. Smith,’ and end with ‘Thank you.’” (A made-up name is fine.)</p>' +
            '<p>Weak prompts usually score 1 or 2: generic tips, or an email with blanks like [Teacher’s Name]. Strong prompts usually score 2 or 3. ' +
            'For Question 2, any part can be the biggest difference, as long as you compare the two answers.</p>'
        },
        {
          label: 'Check: Beyond Words', when: 'after the image table and Question 5',
          html: '<p>A weak prompt with an image (“explain this”) usually gets a general summary of everything in the picture. A strong prompt tells Gemini what to do with it, for example: ' +
            '“Act as a study partner. This is a photo of my notes on cell parts for a 10th grade biology test. Make 5 quiz questions from these notes, one at a time.”</p>' +
            '<p><b>What Gemini misreads:</b> messy handwriting, small numbers, arrows and table lines are the most common problems. Always compare the answer to the image. ' +
            'If it made something up, that’s the same problem as Lesson 6: it predicts what sounds right.</p>' +
            '<p><b>Question 5:</b> An image is better when typing it all would take too long or the layout matters, like a table, a diagram or a page of notes. ' +
            'It’s risky when the picture shows people, names, grades, addresses or anything private, or when Gemini could misread something important and you don’t check it.</p>'
        }
      ],
      finish: [
        'Both prompt makeovers are run and scored, and Question 2 is answered.',
        'Your real task has 3 versions, each run and scored, and Question 3 is answered.',
        'The Part 3 checklist table and Question 4 are filled in.',
        'The Part 4 image table and Question 5 are filled in.',
        'All three checks are done, and the Think about it question is answered.'
      ]
    },
    {
      n: 8, title: 'When AI Gets It Wrong', key: 'u1l8', status: 'ready',
      q: 'How do I know if an AI answer is true?',
      plan: [
        ['Warm-up: Would You Trust This?', 4], ['Read This First: Catching AI Mistakes', 7], ['Part 1: Fact or Fabrication?', 13],
        ['Part 2: Try to Trip Up Gemini', 12], ['Part 3: How Risky Is It?', 5], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: Would You Trust This?', when: 'after Read This First',
          html: '<p><b>It’s made up.</b> The 2019 Newbery Medal went to <i>Merci Suárez Changes Gears</i> by Meg Medina. ' +
            '<i>The Lost Orchard</i> by Mara Kelling doesn’t appear to exist.</p>' +
            '<p>Any trust rating was fine. The answer sounded believable because it named a real award and a real year. ' +
            'That’s what makes hallucinations tricky. A quick search for “2019 Newbery Medal” settles it.</p>'
        },
        {
          label: 'Check: Fact or Fabrication?', when: 'after all six verdicts and Question 2',
          html: '<table><tr><th>#</th><th>Verdict</th><th>What reliable sources show</th></tr>' +
            '<tr><td>A · Great Wall from space</td><td>False</td><td>A common myth. NASA says the wall is very hard or impossible to see from orbit with bare eyes. It’s narrow and close to the color of the land.</td></tr>' +
            '<tr><td>B · Octopus hearts</td><td>True</td><td>Octopuses have three hearts: two pump blood through the gills, one pumps it to the rest of the body.</td></tr>' +
            '<tr><td>C · Indiana’s capital</td><td>True</td><td>Corydon was the first state capital (1816–1825). It moved to Indianapolis in 1825.</td></tr>' +
            '<tr><td>D · Einstein failed math</td><td>False</td><td>A popular myth. He was excellent at math and taught himself calculus as a teenager.</td></tr>' +
            '<tr><td>E · Lincoln and the internet</td><td>Made up</td><td>Lincoln died in 1865, long before the internet. It’s a joke that spreads online.</td></tr>' +
            '<tr><td>F · Gum chewing study</td><td>Made up</td><td>No such study shows up in any reliable source. If you can’t find a study, book or quote anywhere reliable, treat it as made up.</td></tr></table>' +
            '<p>Every verdict needs a real source, not “Gemini said so.” F is usually the hardest, because you can’t prove something doesn’t exist.</p>'
        },
        {
          label: 'Check: How Risky?', when: 'after your ranking and Question 4',
          html: '<p>Rankings vary. What matters is your evidence from Part 2. Most groups find:</p>' +
            '<table><tr><th>Type</th><th>Usually</th><th>Why</th></tr>' +
            '<tr><td>Local or rare</td><td>Most risky</td><td>There isn’t much text about it, so Gemini fills the gap with something that sounds right.</td></tr>' +
            '<tr><td>Trick question</td><td>Very risky</td><td>Gemini often goes along with the false idea built into the question.</td></tr>' +
            '<tr><td>Recent</td><td>Depends</td><td>It can be out of date, unless it searched the web for you.</td></tr>' +
            '<tr><td>Well-known facts and explanations</td><td>Least risky</td><td>There’s a lot of text about them in its training data.</td></tr></table>'
        }
      ],
      finish: [
        'All six claims have a verdict and a real source, and Question 2 is answered.',
        'You wrote four risky questions, verified at least 2 answers, and answered Question 3.',
        'The ranking table and Question 4 are filled in, and all three checks are done.',
        'Your group picked an audit topic for next class, and the Think about it question is answered.'
      ]
    },
    {
      n: 9, title: 'Gemini Audit Workshop', key: 'u1l9', status: 'ready', group: true,
      q: 'How accurate is Gemini on a topic I know well?',
      plan: [
        ['Read This First: How an Audit Works', 5], ['Step 1: Plan Your Audit', 7],
        ['Steps 2 and 3: Ask, Score, Check', 25], ['Step 4: What’s the Pattern?', 5], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Scoring Practice', when: 'before you start Step 1',
          html: '<p>Score these three made-up answers for accuracy and usefulness (0 to 2), then compare.</p>' +
            '<table><tr><th>Question and Gemini’s answer</th><th>Accuracy</th><th>Usefulness</th><th>Why</th></tr>' +
            '<tr><td>“How many players are on a basketball team on the court?” · “Five players per team.”</td><td>2</td><td>2</td><td>Correct, clear and answers exactly what was asked.</td></tr>' +
            '<tr><td>“How do I improve my free throws?” · “Practice more.”</td><td>2</td><td>0 or 1</td><td>True, but it doesn’t really help. Accurate isn’t the same as useful.</td></tr>' +
            '<tr><td>“Why did the NBA ban the three-point shot in 2015?” · “It was banned to make games more balanced.”</td><td>0</td><td>0</td><td>It never happened. A good answer would correct the false idea in the question.</td></tr></table>' +
            '<p>Every real score needs evidence: a link to a reliable source, or something your group knows firsthand. “Gemini said so” never counts.</p>'
        }
      ],
      finish: [
        'Your group’s Project Guide Part 3 table has all 10 questions, both scores and evidence in every row.',
        'Your group answered Project Guide Questions 8 and 9.',
        'You added your own sentence to the Think about it box.'
      ]
    },
    {
      n: 10, title: 'Using AI Responsibly', key: 'u1l10', status: 'ready',
      q: 'When should I use AI, and when shouldn’t I?',
      plan: [
        ['Warm-up: OK or Not OK?', 4], ['Read This First: Using AI the Right Way', 8], ['Part 1: Support or Replace?', 11],
        ['Part 2: Privacy and Credit', 8], ['Part 3: Our Class AI Use Agreement (Project Guide)', 10], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: OK or Not OK?', when: 'after Read This First',
          html: '<table><tr><th>Situation</th><th>Answer</th><th>Why</th></tr>' +
            '<tr><td>Jada asks for photosynthesis in simpler words</td><td>OK</td><td>It supports her learning. She still has to learn it.</td></tr>' +
            '<tr><td>Marcus turns in what Gemini writes</td><td>Not OK</td><td>The AI did the thinking. It isn’t his work.</td></tr>' +
            '<tr><td>Ella has Gemini quiz her on vocab</td><td>OK</td><td>She’s practicing. The learning is hers.</td></tr>' +
            '<tr><td>Leo types his friend’s full name and address</td><td>Not OK</td><td>His friend’s address is private information.</td></tr></table>'
        },
        {
          label: 'Check: Support or Replace?', when: 'after all eight situations and Question 2',
          html: '<table><tr><th>#</th><th>Best answer</th><th>Why</th></tr>' +
            '<tr><td>A · Practice questions</td><td>Support</td><td>The student still has to answer them and learn the material.</td></tr>' +
            '<tr><td>B · Copying math answers</td><td>Replace</td><td>The AI did the problems. The student couldn’t redo them alone.</td></tr>' +
            '<tr><td>C · Which paragraph is weakest</td><td>Support</td><td>The writing is the student’s. They decide what to change.</td></tr>' +
            '<tr><td>D · Rewrite the whole essay</td><td>Replace (or Depends)</td><td>If AI rewrites everything, it isn’t the student’s writing anymore. “Depends” is OK if only small fixes.</td></tr>' +
            '<tr><td>E · Explain a math step</td><td>Support</td><td>The student learns the step, then proves it on a new problem.</td></tr>' +
            '<tr><td>F · Translate the Spanish assignment</td><td>Depends</td><td>Checking one word is support. Translating the whole thing skips the Spanish practice.</td></tr>' +
            '<tr><td>G · 5 topic ideas</td><td>Support (or Depends)</td><td>The student still picks and researches. Some teachers may say no.</td></tr>' +
            '<tr><td>H · Summary of an unread book</td><td>Replace</td><td>The student didn’t read the book, so it shows no learning.</td></tr></table>'
        },
        {
          label: 'Check: Privacy Rewrites', when: 'after the rewrites and Question 3',
          html: '<table><tr><th>Prompt</th><th>Shouldn’t be shared</th><th>Example rewrite</th></tr>' +
            '<tr><td>Password check</td><td>The actual password</td><td>“What makes a password strong?”</td></tr>' +
            '<tr><td>Birthday message</td><td>Kayla’s full name and address</td><td>“Write a fun birthday message for a friend who loves soccer.”</td></tr>' +
            '<tr><td>Friend failing chemistry</td><td>Sam’s name, grades and stress</td><td>“How can I help a friend who’s stressed about a class?”</td></tr>' +
            '<tr><td>Classmate photo</td><td>A photo of someone who didn’t agree to it</td><td>Don’t do it. Ask first, or use a photo of yourself or something else.</td></tr></table>' +
            '<p><b>Question 3 example:</b> “I used Gemini to answer our 10 audit questions. All scores, evidence and conclusions are our own.”</p>'
        }
      ],
      finish: [
        'The warm-up table, all eight situations and four safer rewrites are filled in.',
        'Questions 1 to 3 are answered, and all three checks are done.',
        'Your group’s three rules are in the Project Guide, Part 4.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 11, title: 'Emerging Tech and Tradeoffs', key: 'u1l11', status: 'ready',
      q: 'Is every new technology worth it?',
      plan: [
        ['Warm-up: Would You Ride?', 4], ['Read This First: Every Technology Is a Tradeoff', 9], ['Part 1: Driverless Cars: Who Wins and Who Loses?', 9],
        ['Part 2: Tradeoffs You Already Make', 6], ['Part 3: Pick Your Case for Tech on Trial (with your group)', 13], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: Who Wins and Who Loses?', when: 'after your stakeholder table and Question 2',
          html: '<p>Your answers will be worded differently. Here are strong examples:</p>' +
            '<table><tr><th>Stakeholder</th><th>Possible benefit</th><th>Possible harm</th></tr>' +
            '<tr><td>Riders</td><td>Fewer crashes; rides any time</td><td>The car can fail in strange situations; cameras record trips</td></tr>' +
            '<tr><td>Pedestrians and cyclists</td><td>Cars that don’t speed, text or drive drunk</td><td>Cars may not handle unusual situations, like the Cruise case</td></tr>' +
            '<tr><td>Taxi, rideshare and truck drivers</td><td>New jobs fixing, monitoring or cleaning the cars</td><td>Could lose their jobs</td></tr>' +
            '<tr><td>People who can’t drive</td><td>Independence: getting to work, school or the doctor on their own</td><td>May be too expensive or not available where they live</td></tr>' +
            '<tr><td>Cities and police</td><td>Fewer crashes and traffic deaths</td><td>Cars blocking roads or emergency vehicles; new laws needed</td></tr></table>' +
            '<p><b>Question 2:</b> Either side is fine if you name the stakeholder who matters most and give a reason, ideally with evidence like the IIHS crash study.</p>'
        },
        {
          label: 'Check: Everyday Tradeoffs', when: 'after the tradeoffs table',
          html: '<table><tr><th>Technology</th><th>What you gain</th><th>What you give up</th></tr>' +
            '<tr><td>Chromebook web filter</td><td>Protection from harmful sites; fewer distractions</td><td>Some useful sites get blocked; the school sees what you visit</td></tr>' +
            '<tr><td>Smart doorbell camera</td><td>Seeing who’s at the door; package safety</td><td>Recording neighbors and people walking by; the company stores video</td></tr>' +
            '<tr><td>Self-checkout</td><td>Shorter lines, faster trips</td><td>Fewer cashier jobs; you do the work; machines make mistakes</td></tr>' +
            '<tr><td>“For You” feed</td><td>Videos you’ll probably like</td><td>Time and attention; data about everything you watch</td></tr></table>'
        }
      ],
      finish: [
        'The stakeholder table, the tradeoffs table and Questions 1 and 2 are filled in.',
        'Your group’s technology, side and one-sentence claim are in the Project Guide (Part 5, Step 1).',
        'The stakeholder scan for your technology is filled in.',
        'Both checks are done, and the Think about it question is answered.'
      ]
    },
    {
      n: 12, title: 'Real Cases: Faces, Fakes and News', key: 'u1l12', status: 'ready',
      q: 'What happens when AI is used in the real world?',
      plan: [
        ['Warm-up: Faces at the Front Door', 4], ['Read This First: Faces, Fakes and News', 9], ['Part 1: Case Files', 12],
        ['Part 2: Where’s the Line?', 7], ['Part 3: Find Your First Piece of Evidence (with your group)', 10], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Case Files', when: 'after the case table and Question 2',
          html: '<table><tr><th></th><th>Case A: The wrong man</th><th>Case B: The fake video call</th><th>Case C: The fake explosion</th></tr>' +
            '<tr><td>What did AI do?</td><td>Matched a blurry video to a license photo</td><td>Faked the faces and voices of real coworkers</td><td>Created a fake photo of an explosion</td></tr>' +
            '<tr><td>What went wrong?</td><td>It matched the wrong man, and police trusted it</td><td>The worker believed what he saw and heard</td><td>People shared it without checking</td></tr>' +
            '<tr><td>Who was harmed?</td><td>Robert Williams and his family</td><td>Arup, which lost about $25 million</td><td>Investors, and everyone who was scared or misled</td></tr>' +
            '<tr><td>What would have prevented it?</td><td>Checking other evidence; treating a match as only a lead</td><td>Checking a second way he already trusted before sending money</td><td>Lateral reading: checking official or news sources before sharing</td></tr></table>' +
            '<p><b>Question 2:</b> Any case works if you explain why and use a word from today, like surveillance, deepfake or misinformation.</p>'
        },
        {
          label: 'Check: Where’s the Line?', when: 'after the ratings table and Question 3',
          html: '<p>Ratings vary. What matters is your reasoning. Typical answers:</p>' +
            '<table><tr><th>Use</th><th>Security</th><th>Privacy cost</th><th>Typical decision</th></tr>' +
            '<tr><td>Face unlock on your own phone</td><td>3</td><td>1</td><td>Allow</td></tr>' +
            '<tr><td>Store cameras</td><td>3</td><td>3</td><td>Allow with rules</td></tr>' +
            '<tr><td>Police scanning a crowd at a game</td><td>4</td><td>4</td><td>Allow with rules, or Ban</td></tr>' +
            '<tr><td>School hallway logging</td><td>2</td><td>5</td><td>Ban, or Allow with rules</td></tr></table>' +
            '<p><b>A strong Question 3:</b> “We would allow police scanning at a game only if a match is just a lead and an officer has to confirm it another way before stopping anyone, because of what happened to Robert Williams.”</p>'
        }
      ],
      finish: [
        'The case table, the ratings table and Questions 1 to 3 are filled in.',
        'Evidence 1 is in your group’s Project Guide, in your own words, with a link you opened and checked.',
        'Both checks are done.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 13, title: 'AI and the Future of Work', key: 'u1l13', status: 'ready',
      q: 'Will AI take my future job?',
      plan: [
        ['Warm-up: Grow or Shrink?', 4], ['Read This First: AI and Jobs', 9], ['Part 1: Break a Job Into Tasks', 11],
        ['Part 2: Ask Gemini, Then Check', 10], ['Part 3: Project Check-In (with your group)', 8], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Task Labels', when: 'after both task tables and Question 2',
          html: '<p>Here’s a sample table for a nurse. Compare how you labeled your own careers.</p>' +
            '<table><tr><th>Task</th><th>Label</th><th>Why</th></tr>' +
            '<tr><td>Scheduling appointments</td><td>Automate</td><td>Repetitive and follows clear rules</td></tr>' +
            '<tr><td>Writing notes after each patient visit</td><td>Augment</td><td>AI can draft notes; the nurse checks them</td></tr>' +
            '<tr><td>Watching monitors for warning signs</td><td>Augment</td><td>AI can alert faster; the nurse decides what to do</td></tr>' +
            '<tr><td>Giving shots and checking wounds</td><td>Human</td><td>Hands-on and needs judgment</td></tr>' +
            '<tr><td>Comforting a scared patient or family</td><td>Human</td><td>Needs care and trust</td></tr></table>' +
            '<p><b>A strong Question 2:</b> “We think nursing will mostly change, not disappear, because only one of five tasks could be automated, and the hands-on and caring tasks still need a person.”</p>'
        }
      ],
      finish: [
        'Both task tables, the Gemini check table and Questions 1 to 3 are filled in.',
        'You checked one of Gemini’s claims with a real source.',
        'Your group added Evidence 2 and 3, and who benefits and who is harmed, to the Project Guide.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 14, title: 'Building a Fair Argument', key: 'u1l14', status: 'ready', group: true, gems: ['devil'],
      q: 'How do I make a case people will trust?',
      plan: [
        ['Warm-up: Which Argument Wins?', 3], ['Read This First: The Parts of a Fair Argument', 7], ['Step 1: Face the Devil’s Advocate', 8],
        ['Step 2: Plan Your Video', 12], ['Step 3: Record', 13], ['Wrap Up', 2]
      ],
      checks: [
        {
          label: 'Check: Which Argument Wins?', when: 'after Read This First',
          html: '<p><b>Argument B is more convincing.</b> It has a clear claim, evidence with a source (the $5,000 fine), and it answers the other side.</p>' +
            '<p>Argument A has no evidence, and “everyone knows” isn’t a source. Use Argument B as your model today: claim, evidence, counterargument, rebuttal, and who benefits and who is harmed.</p>'
        }
      ],
      finish: [
        'Your counterargument and rebuttal are in the Project Guide, in your own words.',
        'Your video plan gives every member a speaking part, and your slides have a sources slide.',
        'Your video is 3 minutes or less, uploaded, shared with your teacher and linked in the Project Guide.',
        'You added your own sentence to the Think about it box.'
      ]
    },
    {
      n: 15, title: 'Tech on Trial and Our AI Agreement', key: 'u1l15', status: 'teacher', q: 'What did we decide about AI?',
      plan: [
        ['Warm-up: Looking Back', 3], ['Part 1: Tech on Trial Jury Notes (watch every trial)', 24], ['Part 2: Vote on Our Class AI Use Agreement', 8],
        ['Part 3: Final Reflection (Project Guide, with your group)', 7], ['Wrap Up', 3]
      ],
      finish: [
        'You wrote jury notes for every trial and answered Questions 1 and 2.',
        'You wrote down every class rule that passed.',
        'Your group answered Questions 10, 11 and 12 in the Project Guide, and every part of the tracker is checked off.',
        'The Think about it box is filled in.'
      ]
    }
  ]
});
