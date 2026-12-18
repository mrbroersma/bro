// Unit 4. Loaded by index.html after course.js. Edit this file to change Unit 4.
// Shared settings (SCRIPT_URL, STATUS_URL, GEMS) live in course.js.
// All 18 lessons are self-run (16–18 added Dec 2026 as extra lessons). Lessons 1-10 were rebuilt as self-run guides on Nov 28, 2026. Quizzes: quizzes.js.

COURSE.units.push({
  n: 4,
  title: 'Cybersecurity and Privacy',
  question: 'How safe is my data, and what am I trading for convenience?',
  colors: { main: '#B42B2B', light: '#F9E3E1', dark: '#5E1515' },
  blurb: 'Learn how real attacks work, protect yourself without making your devices impossible to use, find out what companies collect about you, and work as a security consultant for a family whose digital life is a mess.',
  project: {
    key: 'u4project',
    title: 'Security Audit Project Guide',
    text: 'One shared file for your whole group (up to 4 people). One person clicks first and types in up to 3 teammates’ emails. After that, teammates click the same button to open the group’s file.'
  },
  lessons: [
    { n: 1, title: 'Why Cybersecurity Matters', key: 'u4l1', status: 'ready', q: 'Would a hacker really care about me?', plan: [['Warm-up: Your Worst Day Online', 4], ['Read This First: Why You Are a Target', 5], ['Part 1: My Digital Life Map', 9], ['Part 2: The Attacker’s Shopping List', 6], ['Part 3: Real Case: The School Records Breach', 6], ['Part 4: Meet Your Client (with your group)', 10], ['Wrap Up', 3]], checks: [{ label: 'Check: Shopping List', when: 'after the Shopping List table', html: '<table><tr><th>#</th><th>Main use</th><th>Why (and what else it fits)</th></tr><tr><td>1 · Gaming account</td><td>Make money</td><td>Resold, or items traded away. Also trick: message friends in the game.</td></tr><tr><td>2 · Snapchat or Instagram</td><td>Trick people</td><td>Friends trust messages from you. Popular accounts are also sold.</td></tr><tr><td>3 · Personal email</td><td><b>Unlock accounts</b></td><td>Password resets go to your email. Whoever has it can reset everything else.</td></tr><tr><td>4 · Family streaming login</td><td>Make money</td><td>Sold cheaply to strangers. A reused password unlocks other accounts too.</td></tr><tr><td>5 · School email</td><td>Trick people</td><td>Classmates and teachers trust school emails.</td></tr><tr><td>6 · Parent’s saved card</td><td>Make money</td><td>Purchases until someone notices.</td></tr><tr><td>7 · Phone number</td><td>Unlock accounts</td><td>Login codes are texted to it.</td></tr><tr><td>8 · Name, birthday and address</td><td>Unlock accounts</td><td>Answers security questions and helps open accounts in your name.</td></tr></table><p>A different main use is fine if your reason makes sense. <b>Question 4:</b> most experts pick <b>#3, your personal email</b>. It’s the master key: an attacker clicks “Forgot password?” on your other accounts and the reset links go to them.</p>' }, { label: 'Check: The School Records Breach', when: 'after Question 8', html: '<table><tr><th>Question</th><th>A strong answer</th></tr><tr><td>6</td><td>Anyone can be hurt by an attack, even people who did everything right. Sometimes the company holding your information is the one that gets hacked.</td></tr><tr><td>7</td><td>Your <b>birthday</b> and <b>Social Security number</b> can never be changed, so an attacker could use them years from now to pretend to be you or open accounts in your name.</td></tr><tr><td>8</td><td>You can’t trust a criminal to really delete the data. Once it’s copied, they or someone else can keep it and ask for money again.</td></tr></table>' }], finish: ['Question 1, your Digital Life Map and Questions 2 and 3 are filled in.', 'The Shopping List table and Questions 4 and 5 are filled in.', 'Questions 6 to 9 are answered.', 'Your group has at least 3 Vulnerability Log entries in the Project Guide.', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 2, title: 'Phishing and Social Engineering', key: 'u4l2', status: 'ready', q: 'How do scammers trick smart people?', plan: [['Warm-up: Would You Tap It?', 3], ['Read This First: Hacking People, Not Computers', 7], ['Part 1: Real or Scam?', 12], ['Part 2: Phishing Lab (with your group)', 16], ['Wrap Up', 3]], checks: [{ label: 'Check: Real or Scam', when: 'after the whole table', html: '<table><tr><th>#</th><th>Answer</th><th>Best evidence</th><th>Button(s)</th></tr><tr><td>1</td><td><b>Scam</b></td><td>The link goes to video-share.co, not instagram.com. The friend’s account was probably hacked.</td><td>Fear, trust</td></tr><tr><td>2</td><td><b>Scam</b></td><td>The link really goes to com-appeal.help. A 24-hour threat.</td><td>Urgency, fear</td></tr><tr><td>3</td><td>Real</td><td>It’s from accounts.google.com, has no deadline and tells you to check for yourself.</td><td>None</td></tr><tr><td>4</td><td><b>Scam</b></td><td>That code is a login code for <b>your own</b> account. Never share it.</td><td>Trust, helpfulness, urgency</td></tr><tr><td>5</td><td><b>Scam</b></td><td>dlscord with an L, a stranger, “expires tonight.”</td><td>Excitement, urgency</td></tr><tr><td>6</td><td>Real</td><td>The known district number, no link, asks for nothing.</td><td>None</td></tr><tr><td>7</td><td><b>Scam</b></td><td>“Free,” but you pay shipping. 41K followers but only 8 posts.</td><td>Excitement</td></tr><tr><td>8</td><td><b>Scam</b></td><td>Unknown number, “can’t talk,” wants gift card codes.</td><td>Trust, helpfulness</td></tr></table><p><b>Question 3:</b> a real friend’s account can still send a scam if it was hacked, because the scammer messages everyone who trusts them. Check by asking them in person or in a new message <b>you</b> start.</p>' }, { label: 'Check: Marcus’s Choice', when: 'after Question 4', html: '<p><b>Question 4:</b> Marcus isn’t right. The scammer has his password, and he uses it everywhere, so they could log in any time. He should tell Dana so they can fix it together. Hiding it is what makes it worse.</p><p><b>In the Phishing Lab, the first damage-control steps are:</b> stop, change the password by typing lakeshorecu.org yourself (and every account that used the same password), call the credit union, then report the message.</p>' }], finish: ['Question 1, the Real or Scam table and Questions 2 and 3 are filled in.', 'Your group’s Phishing Lab is done in the Project Guide, and Question 4 is answered.', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 3, title: 'Malware and Ransomware', key: 'u4l3', status: 'ready', q: 'What happens when bad software gets in?', plan: [['Warm-up: The One Thing You Can’t Get Back', 3], ['Read This First: Bad Software', 6], ['Part 1: Download Decisions', 7], ['Part 2: Real Case: The Day School Stopped', 7], ['Part 3: Is It Worth It?', 6], ['Part 4: Grandma Rose and Jaden (with your group)', 11], ['Wrap Up', 3]], checks: [{ label: 'Check: Download Decisions', when: 'after Question 2', html: '<table><tr><th>#</th><th>Get it?</th><th>Why</th></tr><tr><td>1 · V-Bucks generator .exe</td><td><b>No</b></td><td>Generators don’t exist. The .exe is the scam.</td></tr><tr><td>2 · Stranger’s “hacked client” .zip</td><td><b>No</b></td><td>Common bait for password-stealing malware.</td></tr><tr><td>3 · Chrome update in the menu</td><td>Yes</td><td>It comes from the browser itself and closes known holes.</td></tr><tr><td>4 · “5 viruses” pop-up</td><td><b>No</b></td><td>Websites can’t scan your computer. The “cleaner” is the malware.</td></tr><tr><td>5 · Official Spotify app</td><td>Yes</td><td>Official store, real publisher.</td></tr><tr><td>6 · Cracked game .zip</td><td><b>No</b></td><td>One of the top ways malware spreads. It’s also piracy.</td></tr><tr><td>7 · Receipt_0921.pdf.exe</td><td><b>No</b></td><td>A program disguised as a PDF.</td></tr><tr><td>8 · Free VPN extension</td><td><b>No</b></td><td>Unknown developer, and it can read and change everything you do online.</td></tr></table><p><b>Question 2:</b> .exe means it’s a <b>program</b> that runs when you open it. Only the last ending is real. Someone added “.pdf” so it would look like a harmless receipt.</p>' }, { label: 'Check: The Day School Stopped', when: 'after Question 4', html: '<p><b>Question 3:</b> it became a safety problem because the school couldn’t take attendance or see emergency contacts and <b>who was allowed to pick up each student</b>.</p><p><b>Question 4:</b> with a backup, wipe or reset the computer and restore your files, and don’t pay. Without one, don’t pay either: there’s no guarantee you’ll get a key, paying funds more attacks, and the FBI advises against it. Report it, get help from an adult or IT, and start backing up.</p>' }, { label: 'Check: Jaden’s Computer', when: 'after Question 6', html: '<p>Any download that matches a symptom is fine if you explain it. A strong answer: the changed home page and the pop-ups match the <b>SearchBoost extension</b> (adware), and a loud fan when he isn’t gaming suggests a <b>cryptominer</b> hidden in the cracked game or the pop-up “driver update.”</p><p><b>Don’t forget Rose:</b> her photos have no backup, her laptop no longer gets updates, and the remote-control program the fake technician installed may still be on it.</p>' }], finish: ['Question 1, the Download Decisions table and Question 2 are filled in.', 'Questions 3 and 4 are answered.', 'The ratings table and Question 5 are filled in.', 'Your group added at least 4 Vulnerability Log entries, and Question 6 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 4, title: 'Passwords, Passphrases and 2FA', key: 'u4l4', status: 'ready', q: 'What actually makes a password strong?', plan: [['Warm-up: How Do People Pick Passwords?', 2], ['Read This First: How Passwords Get Cracked', 7], ['Part 1: Crack Ranking', 8], ['Part 2: Build a Passphrase, Then Pick Your Protection', 8], ['Part 3: Marcus’s Passwords (with your group)', 14], ['Wrap Up', 3]], checks: [{ label: 'Check: Crack Ranking', when: 'after Question 3', html: '<table><tr><th>Password</th><th>Length</th><th>Rank</th><th>Instant?</th><th>Why</th></tr><tr><td>F · purple-taco-glacier-violin</td><td>26</td><td>1</td><td>N</td><td>Longest, and the words are random.</td></tr><tr><td>D · R7#kq!2Z</td><td>8</td><td>2</td><td>N</td><td>Truly random with a full mix, but only 8 characters.</td></tr><tr><td>C · xqzvbtle</td><td>8</td><td>3</td><td>N</td><td>Random but short and lowercase only: about two weeks.</td></tr><tr><td>B · Brutus2009!</td><td>11</td><td>4–8</td><td><b>Y</b></td><td>Pet name + year + ! is a classic pattern, and it was already leaked (Exhibit D).</td></tr><tr><td>G · Summer2026!</td><td>11</td><td>4–8</td><td><b>Y</b></td><td>Season + year + ! is one of the most common patterns.</td></tr><tr><td>E · Jaden12Jaden12</td><td>14</td><td>4–8</td><td><b>Y</b></td><td>Name + number, repeated. Long but predictable.</td></tr><tr><td>H · iloveyou</td><td>8</td><td>4–8</td><td><b>Y</b></td><td>On every common-password list.</td></tr><tr><td>A · 123456</td><td>6</td><td>8</td><td><b>Y</b></td><td>One of the most common passwords in the world.</td></tr></table><p>F and D can be swapped if you explained why. Ranks 4 to 8 can be in any order, as long as all five are marked instant.</p><p><b>Warm-up:</b> the most common passwords for Gen Z are simple number runs and the word “password” (NordPass, 2025).</p><p><b>Question 2:</b> it follows a pattern cracking tools try first (pet name + year + !), and it’s already been leaked in the FitTrack breach. <b>Question 3:</b> F is easier to remember <b>and</b> harder to crack. Length plus randomness gives you both.</p>' }, { label: 'Check: Pick Your Protection', when: 'after Question 4', html: '<table><tr><th>Option</th><th>Security</th><th>Convenience</th><th>The catch</th></tr><tr><td>One password everywhere</td><td>Very low</td><td>High</td><td>One leak opens every account.</td></tr><tr><td>A memorized passphrase per account</td><td>Medium to high</td><td>Low</td><td>Hard to remember dozens, so people slip back into reuse.</td></tr><tr><td>A password manager</td><td>High</td><td>High</td><td>Protect the manager with one strong passphrase.</td></tr><tr><td>A password manager + 2FA</td><td><b>Highest</b></td><td>Medium</td><td>A stolen password alone isn’t enough. Best for email and banking.</td></tr></table><p><b>Question 4:</b> strong answers pick a manager + 2FA (or a unique passphrase + 2FA) for email, say what they give up (entering a code, setting things up) and explain that email matters most because it resets every other password.</p>' }, { label: 'Check: Marcus’s Passwords', when: 'after Question 5', html: '<p><b>Question 5, one strong chain:</b> (1) Attackers steal FitTrack’s database with Marcus’s email and scrambled password. (2) Brutus2009! is a common pattern, so they crack it quickly. (3) They try that email and password on other sites. It works on his email, because he reuses it. (4) From his email they can reset other passwords and read alerts, and they try the same password at the bank. (5) The bank’s text code is the last barrier, and they may try to trick him into sharing it.</p><p><b>Vulnerabilities to look for:</b> the same password everywhere, a work password that only adds one more !, the breached password never changed, 2FA only on the bank, passwords saved on a device with no lock screen, and a public FitTrack profile that shows where he runs and when he’s gone.</p><p><b>Dana is mostly fine:</b> long, different passphrases and codes on her email and shopping. Her paper notebook at home is a small risk only if it’s lost or someone in the house shouldn’t see it.</p>' }], finish: ['Question 1, the Crack Ranking table and Questions 2 and 3 are filled in.', 'Your practice passphrase, the protection table and Question 4 are done.', 'Your group added at least 4 Vulnerability Log entries, and Question 5 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered, with no real passwords anywhere.'], gems: ['audit'] },
    { n: 5, title: 'Encryption: Locks and Keys', key: 'u4l5', status: 'ready', q: 'How can a secret travel across the internet safely?', plan: [['Warm-up: Crack the Note', 3], ['Read This First: Locks and Keys', 6], ['Part 1: Secret Messages', 8], ['Part 2: Who Holds the Key?', 6], ['Part 3: Debate: A Secret Way In?', 7], ['Part 4: The Router and the Doorbell (with your group)', 11], ['Wrap Up', 3]], checks: [{ label: 'Check: Crack the Note', when: 'after Question 1', html: '<p><b>MEET ME AT THE LOCKERS.</b> Each letter was shifted forward 3, so you shift each one back 3. A good clue: WKH appears in the note, and moving each letter back 3 turns it into THE.</p>' }, { label: 'Check: Secret Messages', when: 'after Question 4', html: '<p><b>Question 2:</b> THE PIZZA IS IN THE CAFETERIA. The key was <b>7</b>.</p><p><b>Question 3:</b> answers vary. You should have tried somewhere between 1 and 25 keys.</p><p><b>Question 4:</b> a Caesar cipher has only <b>25 possible keys</b>, so you can try them all. Common words like THE also give it away. It would be much harder with far more possible keys, like billions, so nobody could try them all.</p>' }, { label: 'Check: Who Holds the Key?', when: 'after Question 6', html: '<p><b>Question 5:</b> No. The lock means the connection is encrypted, so nobody on the Wi-Fi can read your password on the way. It doesn’t mean the site is real or honest. A fake login page can have a lock too. Still check the web address.</p><p><b>Question 6:</b> a company might want to read messages to show ads, to catch scams, bullying or illegal content, or because a government pressures it. That helps the company and police, and can protect kids, but it hurts users’ privacy: the company, a hacker who breaks into it, or a government could read the messages. Any answer that names who benefits and who loses is strong.</p>' }, { label: 'Check: The Router and the Doorbell', when: 'after Question 8', html: '<table><tr><th>Exhibit</th><th>What’s wrong</th></tr><tr><td>B</td><td>Router login is still the factory default, <b>admin / admin</b>.</td></tr><tr><td>B</td><td>Remote management is on, so settings can be changed from outside the home.</td></tr><tr><td>B</td><td>Firmware last updated in 2019, and the 2015 router may no longer get updates.</td></tr><tr><td>B</td><td>The Wi-Fi password hollis2015 is weak, old and printed on a card on the fridge.</td></tr><tr><td>B</td><td>No guest network: all 14 devices share one network.</td></tr><tr><td>B</td><td>Two connected devices nobody recognizes.</td></tr><tr><td>K</td><td>The PorchCam password is Brutus2009!, reused everywhere, and two-step verification is off.</td></tr><tr><td>K</td><td><b>Uncle Ray</b> still has access two years after his visit.</td></tr><tr><td>K</td><td>End-to-end encryption is available but off.</td></tr><tr><td>K</td><td>Audio recording is on, and the camera records the sidewalk and the neighbors’ driveway.</td></tr><tr><td>K</td><td>Police video requests are allowed by default, clips go to the Neighbors app, and video stays in PorchCam’s cloud for 60 days.</td></tr></table><p><b>Not a problem:</b> the Wi-Fi uses WPA2 encryption. That’s fine for a home network with a strong password.</p><p><b>Question 8:</b> either answer works if it names a gain and a cost. Turning it on means a PorchCam breach or anyone at the company couldn’t see the video. The family gives up some features, like watching clips on the website, and sharing clips with police or the Neighbors app gets harder.</p>' }], finish: ['Question 1 and Questions 2 to 4 are filled in, with your own encrypted message.', 'Questions 5, 6 and 7 are answered.', 'Your group’s Vulnerability Log has 15 or more entries, and Question 8 is answered.', 'All four checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 6, title: 'Security vs. Usability', key: 'u4l6', status: 'ready', q: 'Why is the safest system the most annoying?', plan: [['Warm-up: The Feature You Turned Off', 3], ['Read This First: The Security Seesaw', 6], ['Part 1: Lock It Down', 6], ['Part 2: Rate the Risk', 5], ['Part 3: Risk Table and Recommendations (with your group)', 20], ['Wrap Up', 3]], checks: [{ label: 'Check: Lock It Down and Rate the Risk', when: 'after Question 3', html: '<table><tr><th>Design</th><th>Security</th><th>Usability</th><th>What players would actually do</th></tr><tr><td>A · Easy Mode</td><td>1</td><td>3</td><td>Use 1234 and stay logged in everywhere. Accounts get taken over easily.</td></tr><tr><td>B · Fortress Mode</td><td>3 on paper</td><td>1</td><td>Write passwords down, reuse them, approve codes without thinking, or quit the game.</td></tr><tr><td>C · Smart Mode</td><td>3</td><td>2–3</td><td>Pick a passphrase once and rarely see a code. <b>Best choice.</b></td></tr><tr><td>D · No Password</td><td>1</td><td>3</td><td>Anyone can log in as anyone. Rare items get stolen right away.</td></tr></table><p><b>Question 2:</b> Smart Mode, because a long passphrase is hard to guess and players only see a code on a new device, so they won’t get fed up. Fortress Mode backfires because players write the password down, reuse it or stop playing.</p><table><tr><th>#</th><th>Situation</th><th>Typical score</th></tr><tr><td>1</td><td>Reused password, old forum just breached</td><td>3 × 2 or 3 = 6 to 9</td></tr><tr><td>2</td><td>Signed in on a library computer</td><td>2 × 2 = 4</td></tr><tr><td>3</td><td>Burglar steals your game saves</td><td>1 × 1 = 1</td></tr><tr><td>4</td><td>Public name, school and birthday</td><td>2 × 3 = 6</td></tr><tr><td>5</td><td>Only copy of your art on a crashing laptop</td><td><b>3 × 3 = 9</b></td></tr></table><p>Your scores don’t have to match exactly, but you should be able to explain any that are different. <b>Question 3:</b> the burglar sounds scary but scores 1, because nobody breaks in for game saves. The crashing laptop sounds boring but scores 9, because it’s already crashing and the art can’t be replaced. Scoring makes you fix what’s likely and serious, not just what sounds dramatic.</p>' }, { label: 'Check: Your Risk Table', when: 'after Question 4', html: '<p>There’s no single right top 5. Full credit means correct math (multiply!), rows in order, and a case-file detail for every score. Here’s one strong ranking:</p><table><tr><th>Rank</th><th>Vulnerability</th><th>L × H</th><th>Why</th></tr><tr><td>1</td><td>Marcus reuses one password, and it already leaked</td><td>3 × 3 = 9</td><td>It’s in the FitTrack breach, and the same password opens his email and bank.</td></tr><tr><td>2</td><td>Rose’s laptop may still be under the scammer’s control</td><td>3 × 3 = 9</td><td>She let a fake technician take over, the remote program may still be there, and her only copy of the family photos is on it.</td></tr><tr><td>3</td><td>Jaden’s PC shows signs of infection</td><td>3 × 2 = 6</td><td>Antivirus off, cracked downloads, pop-ups and a loud fan. It could steal saved logins.</td></tr><tr><td>4</td><td>No family plan for a voice-clone call</td><td>2 × 3 = 6</td><td>Scammers can fake a family member’s voice. Without a code word, someone could send money.</td></tr><tr><td>5</td><td>Router still uses admin / admin with remote management on</td><td>2 × 3 = 6</td><td>Anyone who finds it online can try the factory login and take over the home network.</td></tr></table><p><b>Fine as is or low priority:</b> voice shopping on the smart speaker (low), Dana’s paper notebook, the WPA2 Wi-Fi, the thermostat and the real FitTrack email.</p><p><b>A strong recommendation #1:</b> Marcus changes the leaked password first, installs a password manager, gives his email and bank their own long passwords and turns on two-factor for email. More secure, but it takes about an hour to set up and he has to remember one strong master password. It sticks because the manager fills in passwords for him, so logging in is faster than typing.</p>' }], finish: ['Question 1, the Lock It Down table and Question 2 are filled in.', 'The Rate the Risk table and Question 3 are filled in.', 'Your group’s Risk Table, Project Question 5 and Recommendations #1 and #2 are done, and Question 4 is answered.', 'Both checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 7, title: 'Privacy vs. Security', key: 'u4l7', status: 'ready', q: 'Should we give up privacy to be safer?', plan: [['Warm-up: The Safety Trade', 3], ['Read This First: Two Things We Want', 6], ['Part 1: Where Do You Draw the Line?', 9], ['Part 2: Real Case: The School That Watched Everything', 7], ['Part 3: The Hollis Family’s Dilemma (with your group)', 15], ['Wrap Up', 3]], checks: [{ label: 'Check: Where Do You Draw the Line?', when: 'after Question 2', html: '<p>There are no right ratings. A strong reason says <b>who</b> is affected, <b>whether they know</b>, or a <b>middle option</b>. Here’s how people often rate them:</p><table><tr><th>#</th><th>Typical range</th><th>A strong reason</th></tr><tr><td>1 · Hallway cameras</td><td>1–2</td><td>Everyone knows they’re there, they only cover public spaces, and they help after a fight or break-in.</td></tr><tr><td>2 · Document scanning</td><td>2–4</td><td>It might catch a student in crisis, but it reads everyone’s writing, and most students don’t know what gets flagged.</td></tr><tr><td>3 · Always-on location</td><td>1–3</td><td>The teen knows and it helps in an emergency, but being watched all the time can feel like no trust.</td></tr><tr><td>4 · Secretly reading messages</td><td>4–5</td><td>It reads friends’ messages too, and they never agreed. Doing it secretly breaks trust.</td></tr><tr><td>5 · Street doorbell</td><td>3–4</td><td>It protects one house but records neighbors and conversations, and keeps them a long time.</td></tr><tr><td>6 · Stadium face scan</td><td>2–4</td><td>It finds banned people fast, but it scans thousands of innocent fans and stores their faces.</td></tr></table><p><b>Question 2:</b> a strong answer explains your partner’s side as fairly as your own.</p>' }, { label: 'Check: The School That Watched Everything', when: 'after Question 4', html: '<p><b>Question 3:</b> it made students safer by flagging writing about self-harm, so counselors could reach students in crisis and call parents quickly. It made some students less safe because thousands of private documents with names were stored at links anyone could open.</p><p><b>Question 4:</b> any specific rule you can defend. For example: “Only a trained counselor can see flagged documents, and screenshots are deleted after 30 days.” “Tell students and families exactly what is scanned.” “Screenshots always need a login, from day one.” A strong answer explains how the rule keeps most of the safety while lowering the privacy cost.</p>' }, { label: 'Check: The Hollis Family’s Dilemma', when: 'after Question 5', html: '<table><tr><th></th><th>Option A: PorchCam</th><th>Option B: FamilyGuard</th></tr><tr><td>Security benefit</td><td>Helped catch a package thief. The family can see who comes to the door.</td><td>Her parents responded to a real danger and could spot it if someone contacts Lily again.</td></tr><tr><td>Whose privacy it costs</td><td>Neighbors, people on the sidewalk, delivery workers, anyone talking near the door.</td><td>Lily, plus every friend who messages her. A third company also stores her data.</td></tr><tr><td>Keep</td><td>Motion alerts and recording at the front door.</td><td>Location sharing, as long as Lily knows.</td></tr><tr><td>Change</td><td>Turn off audio, block out the sidewalk and neighbors’ driveway, keep video for less time, decide together before sharing clips with police. Also fix the security problems: new password, two-step on, remove Uncle Ray.</td><td>Tell Lily what the app does, turn off reading every message and screenshots, and agree on a family plan (she tells them if a stranger contacts her).</td></tr></table><p>Either option, and either answer to Question 8, is fine if your reasons are strong and you include the other side.</p>' }], finish: ['The Safety Trade table and Question 1 are filled in.', 'Your ratings and Question 2 are filled in.', 'Questions 3 and 4 are answered.', 'Your group finished Part 5 Step 1 and Question 8 in the Project Guide, and Question 5 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 8, title: 'What Apps Know About You', key: 'u4l8', status: 'ready', q: 'What do apps know that I never told them?', plan: [['Warm-up: How Does Your Feed Know You?', 3], ['Read This First: Two Kinds of Data', 6], ['Part 1: Inference Detective', 10], ['Part 2: Real Case: Your Location, for Sale', 6], ['Part 3: What the Hollis Family’s Apps Know (with your group)', 15], ['Wrap Up', 3]], checks: [{ label: 'Check: Inference Detective', when: 'after Question 3', html: '<table><tr><th>#</th><th>Type</th><th>What an app could figure out</th></tr><tr><td>1 · Profile</td><td>Explicit</td><td>She’s 16 and goes to Ridgeview High.</td></tr><tr><td>2 · Skatepark photo</td><td>Explicit</td><td>She skateboards and just bought new gear.</td></tr><tr><td>3 · 14 skate videos</td><td><b>Implicit</b></td><td>Big skate fan: show her skate ads.</td></tr><tr><td>4 · Same address at night</td><td><b>Implicit</b></td><td>Where she lives.</td></tr><tr><td>5 · Ridgeview High on weekdays</td><td><b>Implicit</b></td><td>Her school and daily schedule.</td></tr><tr><td>6 · SAT and college searches</td><td>Explicit (implicit is OK if you explained it)</td><td>College-bound and interested in engineering.</td></tr><tr><td>7 · Music app after 1 a.m.</td><td><b>Implicit</b></td><td>She stays up late on school nights.</td></tr><tr><td>8 · Paused on a prom dress ad</td><td><b>Implicit</b></td><td>She’s probably going to prom.</td></tr><tr><td>9 · Liked Robotics Club posts</td><td>Explicit</td><td>She’s into robotics and STEM.</td></tr><tr><td>10 · “part-time jobs near me”</td><td>Explicit</td><td>She’s looking for a job.</td></tr></table><p>A like is explicit, because you chose to tap it. What the app concludes from your likes is the inference.</p><p><b>Question 2:</b> together, clues 1, 4 and 5 reveal where Maya lives, what school she goes to and when she’s at each place. A stranger with this data could find her, even though she never posted her address. That’s a <b>safety</b> problem, not just an ad problem.</p><p><b>Question 3:</b> any helpful and creepy pair with a reason. The difference is usually whether she chose to share it and whether it could be used against her.</p>' }, { label: 'Check: Your Location, for Sale', when: 'after Question 4', html: '<p><b>Question 4:</b> only one person sleeps at Maya’s house every night and goes to Ridgeview High every day. Match those two places and you know who it is, even if the data just says “device 4821.”</p>' }, { label: 'Check: What the Hollis Family’s Apps Know', when: 'after Question 5', html: '<table><tr><th>Explicit (shared on purpose)</th><th>Implicit (collected or figured out)</th></tr><tr><td>FitTrack account: name, birth date, email (Exhibit D)</td><td>FitTrack: home location and daily schedule from saved running routes</td></tr><tr><td>Posts, photos and videos the family shared</td><td>FreshMart: guessed something personal from Dana’s purchases (Exhibit M)</td></tr><tr><td>Lily’s birth year entered on an account (even though it was false)</td><td>Video app: interests figured out from watch time</td></tr><tr><td>Rose’s answers to an online quiz</td><td>Location data saved inside photo files</td></tr><tr><td></td><td>Flashlight and Pixel Pets apps: location and contacts collected and likely sold (Exhibit M)</td></tr></table><p><b>Question 9:</b> the app tracks every item the family buys. From one purchase, its system guessed something personal about Dana and started sending coupons based on that guess. She never told it anything. It’s a privacy concern because the guess was about something personal, it was wrong, and anyone who sees her coupons could draw the same conclusion.</p><p><b>Question 5:</b> any family member with a specific exhibit example.</p>' }], finish: ['Question 1, the Inference Detective table and Questions 2 and 3 are filled in.', 'Question 4 is answered.', 'Your group finished Part 5 Step 2 and Question 9 in the Project Guide, and Question 5 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 9, title: 'Privacy Policies and Permissions', key: 'u4l9', status: 'ready', q: 'What did I actually agree to?', plan: [['Warm-up: Your App’s Fine Print (Gemini)', 8], ['Read This First: The Fine Print', 5], ['Part 1: Privacy Policy Scavenger Hunt', 8], ['Part 2: Chromebook Permission Audit', 6], ['Part 3: What Happens to What You Type into School Gemini?', 4], ['Part 4: Fix the Family’s Permissions (with your group)', 9], ['Wrap Up', 3]], checks: [{ label: 'Check: Scavenger Hunt', when: 'after Question 3', html: '<table><tr><th>#</th><th>Section</th><th>Answer</th></tr><tr><td>1</td><td>1</td><td>Any two: username, password, birthday, email, profile photo, videos, comments, messages.</td></tr><tr><td>2</td><td>2</td><td>Any two: what you watch and for how long, likes, shares and skips, device type, operating system, settings, IP address.</td></tr><tr><td>3</td><td>2</td><td>Your <b>IP address</b> gives an approximate location.</td></tr><tr><td>4</td><td>3</td><td>Advertisers and measurement partners share what you do on other sites and apps, such as purchases.</td></tr><tr><td>5</td><td>5</td><td>Any two: service providers, advertisers and business partners, its corporate group, law enforcement (when required), a new owner if Vibely is sold.</td></tr><tr><td>6</td><td>6</td><td><b>Opt out:</b> “Personalized ads are on unless you turn them off.”</td></tr><tr><td>7</td><td>7</td><td><b>No:</b> “Some information may be kept after you delete your account.”</td></tr><tr><td>8</td><td>9</td><td>If you keep using the app, you agree to the new policy.</td></tr></table><p><b>Questions 2 and 3:</b> any answer that names a section and gives a reason. A strong first setting comes from the policy: turn off personalized ads, turn off location, don’t allow contacts, or ask for your data to be deleted.</p><p><b>Warm-up:</b> a “No” on the quote check is a good answer too. It means Gemini got something wrong and you caught it.</p>' }, { label: 'Check: School Gemini', when: 'after Question 6', html: '<p><b>Question 5:</b> your <b>school’s Google administrators</b> can manage and review Gemini use in school accounts. Google says humans at Google don’t review the chats and they aren’t used to train AI. “Not used to train AI” is not the same as “private from my school.”</p><p><b>Question 6:</b> schoolwork, studying, brainstorming and explaining ideas are fine. Leave out anything private or personal (health, family problems, passwords, other people’s information) or anything you wouldn’t want the school to see.</p>' }, { label: 'Check: Fix the Family’s Permissions', when: 'after Question 7', html: '<table><tr><th>App</th><th>Problem</th><th>Change it to</th><th>What the family loses</th></tr><tr><td>Flashlight app (Rose)</td><td>Location and contacts. A flashlight needs neither.</td><td><b>Remove the app.</b> The flashlight is built into the device.</td><td>Nothing</td></tr><tr><td>Pixel Pets (Lily)</td><td>Location and contacts for a pet game</td><td>Location <b>off</b>, contacts <b>off</b></td><td>Little or nothing</td></tr><tr><td>Sunny Weather</td><td>Precise location. A forecast only needs the town.</td><td><b>Approximate</b> location only</td><td>A slightly less exact forecast</td></tr><tr><td>FitTrack</td><td>Location and contacts</td><td>Location <b>while using</b>, contacts <b>off</b></td><td>Friend finding and background tracking</td></tr><tr><td>FreshMart</td><td>Location even when the app is closed</td><td>Location <b>while using</b> or <b>never</b></td><td>Store-specific coupons</td></tr><tr><td>Camera</td><td>Location tags on photos</td><td>Location tags <b>off</b></td><td>The photo map</td></tr><tr><td>Video app</td><td>Contacts</td><td>Contacts <b>off</b></td><td>Friend suggestions</td></tr></table><p>Any three is fine. Full credit means the exact new setting (not just “turn it off” when a middle option exists) and an honest loss.</p>' }], finish: ['Question 1 and the My App table are filled in.', 'The scavenger hunt table and Questions 2 and 3 are filled in.', 'The audit table and Question 4 are filled in.', 'Questions 5 and 6 are answered.', 'Your group fixed three apps in Part 5 Step 3 of the Project Guide, and Question 7 is answered.', 'All three checks are done, with notes added where you missed something.', 'The Think about it question is answered.'], gems: ['audit'] },
    { n: 10, title: 'Audit Check-In', key: 'u4l10', status: 'ready', q: 'Are we where we’re supposed to be?', plan: [['Part 1: Progress Check', 7], ['Part 2: Catch-Up Plan', 2], ['Part 3: Work Time (with your group)', 28], ['Wrap Up: Check In Again', 5]], checks: [], finish: ['Your progress table is filled in and updated at the end of class.', 'Every unfinished part has a name next to it.', 'Your group worked the whole time and ran the Check Yourself boxes in the Project Guide.', 'Question 1 names a specific part, a person and a time.'], gems: ['audit'] },
    {
      n: 11, title: 'Who Owns It?', key: 'u4l11', status: 'ready', gems: ['audit'],
      q: 'Who owns what you make, and what are you allowed to use?',
      plan: [
        ['Warm-up: Who Owns It?', 3], ['Read This First: Four Kinds of Ownership', 6], ['Part 1: Myth or Fact?', 5],
        ['Part 2: You Be the Judge', 11], ['Part 3: Real Cases', 4],
        ['Part 4: Project with your group (Case File and Project Guide)', 12], ['Wrap Up', 3]
      ],
      checks: [
        {
          label: 'Check: Who Owns It?', when: 'after Read This First',
          html: '<table><tr><th>Thing</th><th>Who owns it</th></tr>' +
            '<tr><td>The song stuck in your head</td><td>Usually more than one owner. The songwriters own the song itself, and a record label often owns the recording.</td></tr>' +
            '<tr><td>Your art-class drawing</td><td><b>You do.</b> Copyright is automatic.</td></tr>' +
            '<tr><td>The check-mark sneaker logo</td><td>The sneaker company. That’s a <b>trademark</b>.</td></tr>' +
            '<tr><td>A picture made from one sentence in an AI tool</td><td>Probably <b>nobody</b>. Typing a prompt isn’t enough to own it.</td></tr>' +
            '<tr><td>A game where you throw a ball to catch creatures</td><td>Possibly a company with a <b>patent</b> on how the game works. That’s what you’ll judge in Case 8.</td></tr></table>'
        },
        {
          label: 'Check: Myth or Fact', when: 'after all six rows in Part 1',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr>' +
            '<tr><td>1 · Less than 10 seconds</td><td>Myth</td><td>There’s no safe number of seconds or words.</td></tr>' +
            '<tr><td>2 · Giving credit</td><td>Myth</td><td>Credit is polite, but it isn’t permission.</td></tr>' +
            '<tr><td>3 · Google Images</td><td>Myth</td><td>Search results still belong to the people who made them.</td></tr>' +
            '<tr><td>4 · Not making money</td><td>Myth</td><td>It helps, but it isn’t automatically fair use. All four questions count.</td></tr>' +
            '<tr><td>5 · My own work</td><td>Fact</td><td>Copyright starts the moment you create and save it.</td></tr>' +
            '<tr><td>6 · Parody</td><td>Fact</td><td>Parody can be fair use, but it’s still judged case by case.</td></tr></table>'
        },
        {
          label: 'Check: You Be the Judge', when: 'after all eight cases and Questions 2 and 3',
          html: '<p>Your one-sentence rulings will be worded differently. Look for the same reasons.</p>' +
            '<table><tr><th>Case</th><th>Kind</th><th>Ruling</th><th>Why</th></tr>' +
            '<tr><td>1 · Class project</td><td>Copyright</td><td>OK</td><td>For school, a small piece, only the class sees it, and it doesn’t replace buying the song.</td></tr>' +
            '<tr><td>2 · Same video, online</td><td>Copyright</td><td>Not OK (or Depends)</td><td>Public and earning ad money. YouTube would likely mute it, block it or take the ad money.</td></tr>' +
            '<tr><td>3 · Fan art</td><td>Copyright</td><td>Depends</td><td>The company owns the character. Many allow free fan art, but they could ask him to take it down.</td></tr>' +
            '<tr><td>4 · Fan art for sale</td><td>Copyright / trademark</td><td>Not OK</td><td>Selling it makes money from someone else’s character and competes with official stickers.</td></tr>' +
            '<tr><td>5 · Logo shirt</td><td>Trademark</td><td>Not OK</td><td>Buyers would think the company made or approved the shirt.</td></tr>' +
            '<tr><td>6 · The review</td><td>Copyright</td><td>Likely OK</td><td>Commentary and criticism with short clips. It doesn’t replace the movie.</td></tr>' +
            '<tr><td>7 · The AI picture</td><td>Copyright</td><td>Depends (likely OK to copy)</td><td>A picture from one prompt probably has no copyright, so Jordan likely can’t stop the copying.</td></tr>' +
            '<tr><td>8 · Copycat game</td><td>Patent</td><td>Depends</td><td>A real case: Nintendo vs. the maker of Palworld in Japan. Patents can cover how a game works.</td></tr></table>' +
            '<p><b>Question 2:</b> In class it’s for school and only classmates see it. Online with ads, she’s making money from someone else’s song, and anyone can watch it instead of buying the song.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including Question 5.',
        'All three checks are done, with notes added where you missed something.',
        'Your group finished Part 6, Step 1 and Question 12 in the Project Guide.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 12, title: 'Piracy, Creative Commons and the Law', key: 'u4l12', status: 'ready', gems: ['audit'],
      q: 'Is free ever really free?',
      plan: [
        ['Warm-up: Free or Not?', 4], ['Read This First: Free Is Never Free', 5], ['Part 1: License Decoder', 6],
        ['Part 2: The Creative Commons Hunt (Google Images)', 9], ['Part 3: Copyright Letter with your group (Project Guide)', 14], ['Wrap Up', 4]
      ],
      checks: [
        {
          label: 'Check: Free or Not?', when: 'after Read This First',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why</th></tr>' +
            '<tr><td>1 · Free stream of the big game</td><td>Illegal</td><td>The site doesn’t have the rights to stream it. Sites like this also spread malware and scams.</td></tr>' +
            '<tr><td>2 · Cracked $70 game</td><td>Illegal</td><td>That’s piracy. Cracked games are one of the most common ways malware spreads.</td></tr>' +
            '<tr><td>3 · Library streaming app</td><td>Legal</td><td>The library pays for a license so its members can watch.</td></tr>' +
            '<tr><td>4 · 10-second clip in a review</td><td>Depends (likely legal)</td><td>A short clip used to comment on the movie, for school, is a strong fair use case.</td></tr>' +
            '<tr><td>5 · Radio song in a business ad</td><td>Illegal</td><td>It’s commercial use. The business would need a license for the song.</td></tr>' +
            '<tr><td>6 · 1930 Nancy Drew book</td><td>Legal</td><td>Works from 1930 entered the public domain on January 1, 2026.</td></tr></table>'
        },
        {
          label: 'Check: License Decoder', when: 'after the decoder table and Question 1',
          html: '<table><tr><th>Work</th><th>School slideshow?</th><th>Ad for a shop?</th><th>Edit or remix?</th><th>Credit?</th></tr>' +
            '<tr><td>A · CC BY</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Yes</td></tr>' +
            '<tr><td>B · CC BY-NC</td><td>Yes</td><td><b>No</b></td><td>Yes</td><td>Yes</td></tr>' +
            '<tr><td>C · CC BY-ND</td><td>Yes</td><td>Yes, unedited</td><td><b>No</b></td><td>Yes</td></tr>' +
            '<tr><td>D · CC0</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Not required (nice to do)</td></tr>' +
            '<tr><td>E · © All rights reserved</td><td>Maybe (a short clip with commentary may be fair use)</td><td>No</td><td>No</td><td>Credit doesn’t make it legal</td></tr>' +
            '<tr><td>F · Public domain</td><td>Yes</td><td>Yes</td><td>Yes</td><td>Not required</td></tr></table>' +
            '<p>The tricky ones are usually <b>C</b> (ND allows selling it, but no edits) and <b>E</b> (it depends on how you use it).</p>'
        },
        {
          label: 'Check: Credit Line', when: 'after your TASL table and Question 2',
          html: '<p>Everyone’s image is different, so check yours against this list:</p>' +
            '<table><tr><th>Look for</th><th>Why it matters</th></tr>' +
            '<tr><td>The license does <b>not</b> include NC</td><td>Dana sells candles, so this is commercial use.</td></tr>' +
            '<tr><td>You found the license on the image’s own page</td><td>Google’s filter can be wrong. The page the image came from is the proof.</td></tr>' +
            '<tr><td>All four parts: Title, Author, Source, License</td><td>That’s a complete TASL credit.</td></tr>' +
            '<tr><td>The license name is copied exactly (like CC BY 4.0)</td><td>Different versions have different rules.</td></tr>' +
            '<tr><td>If it’s BY-ND, Dana can’t crop it or add text</td><td>ND means no changes.</td></tr></table>' +
            '<p><b>Example:</b> “Fireplace at the Cabin” by J. Rivera, from Flickr, is licensed under CC BY 2.0.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including the TASL table and Question 2.',
        'All three checks are done, with notes added where you missed something.',
        'Your group’s Copyright Letter (Project Guide Part 6, Step 2) is 150 to 250 words.',
        'The Think about it question and the exit ticket (Question 3) are answered.'
      ]
    },
    {
      n: 13, title: 'AI-Powered Scams', key: 'u4l13', status: 'ready', gems: ['audit'],
      q: 'Can you still trust a voice you know?',
      plan: [
        ['Warm-up: Make a Guess', 3], ['Read This First: Can You Trust a Voice?', 5], ['Part 1: Real or Scam?', 8],
        ['Part 2: Pause, Ask, Check (role-play)', 6], ['Part 3: Test the Code Words', 4],
        ['Part 4: Train Your Own Voice AI (Teachable Machine)', 14], ['Wrap Up', 5]
      ],
      checks: [
        {
          label: 'Check: Make a Guess', when: 'after Read This First',
          html: '<p><b>3 seconds.</b> Researchers found that 3 seconds of someone’s voice was enough for an AI tool to make an 85% match. ' +
            'Most people guess much higher. Keep your guess in your guide. You’ll come back to it in the exit ticket.</p>'
        },
        {
          label: 'Check: Real or Scam?', when: 'after all 8 cards and Question 3',
          html: '<table><tr><th>Card</th><th>Answer and clues</th><th>A good verification move</th></tr>' +
            '<tr><td>A · “Mom” voicemail</td><td><b>Scam.</b> Unknown number, gift cards, “hurry,” “don’t call.”</td><td>Buy nothing. Call Mom on her real number or reach another family member.</td></tr>' +
            '<tr><td>B · “Coach Reyes” video</td><td><b>Scam (likely deepfake).</b> Mouth doesn’t match, deadline tonight, money to an account, “don’t bother the office.”</td><td>Ask the coach in person or check with the athletics office.</td></tr>' +
            '<tr><td>C · Sam’s voice message</td><td><b>Real.</b> Normal request, no money, no rush.</td><td>No special check needed (and don’t just hand over answers).</td></tr>' +
            '<tr><td>D · Basketball star ad</td><td><b>Scam (deepfake).</b> Too good to be true, crypto, one-hour deadline.</td><td>Don’t send anything. Check the player’s real account and report the ad.</td></tr>' +
            '<tr><td>E · Aunt Mel’s call</td><td><b>Real.</b> Known number, no money, nothing secret.</td><td>None needed.</td></tr>' +
            '<tr><td>F · “Cousin” needs bail</td><td><b>Scam.</b> Unknown number, “don’t tell anyone,” money, a “lawyer” will call.</td><td>Hang up. Contact your cousin or their parent on a number you already have.</td></tr>' +
            '<tr><td>G · Classmate video</td><td><b>Likely a deepfake.</b> They deny it, the lighting is off, it’s spreading to hurt someone.</td><td>Don’t share or comment. Tell a trusted adult and report it.</td></tr>' +
            '<tr><td>H · “Principal” message</td><td><b>Real.</b> Asks for nothing and points you to the official website.</td><td>Check the district website, like it says.</td></tr></table>'
        },
        {
          label: 'Check: Code Words', when: 'after all 6 code words and Question 6',
          html: '<table><tr><th>Code word</th><th>Rating</th><th>Why</th></tr>' +
            '<tr><td>Biscuit (your dog)</td><td>👎</td><td>He’s in half your posts, so anyone who follows you knows his name.</td></tr>' +
            '<tr><td>Pepper (Grandma’s first pet)</td><td>👎</td><td>She posted it in a public quiz. Those quizzes collect security-question answers.</td></tr>' +
            '<tr><td>Westfield12</td><td>👎</td><td>Your school and jersey number are easy to find in team photos and posts.</td></tr>' +
            '<tr><td>purple waffle submarine</td><td>👍</td><td>Random, easy to remember and not posted anywhere.</td></tr>' +
            '<tr><td>I love you</td><td>👎</td><td>Anyone would say it, including a scammer on a fake call.</td></tr>' +
            '<tr><td>Your birthday</td><td>👎</td><td>Birthdays are easy to find on social media and in data breaches.</td></tr></table>' +
            '<p><b>Good rules for Question 6:</b> never something posted online; random but easy for everyone to remember; only used when someone asks for money or help.</p>'
        },
        {
          label: 'Check: Your Voice AI', when: 'after the tests table and Questions 8 and 9',
          html: '<p>Every model is different, so your results won’t match exactly. Here’s what usually happens:</p>' +
            '<table><tr><th>Test</th><th>What usually happens</th></tr>' +
            '<tr><td>Each partner says the phrase normally</td><td>Right most of the time, often with a high score.</td></tr>' +
            '<tr><td>Whispering</td><td>The score drops or the model guesses wrong. It only learned your normal voice.</td></tr>' +
            '<tr><td>Copying your partner’s voice</td><td>It sometimes works. The model learned a few sounds, not who you really are.</td></tr>' +
            '<tr><td>A different phrase</td><td>Often still guesses the right person, but less sure. It learned your voice and your phrase together.</td></tr>' +
            '<tr><td>Nobody talks</td><td>Background Noise.</td></tr></table>' +
            '<p><b>Question 8:</b> a voice alone isn’t good proof. A short AI model, or a person doing an impression, can be fooled, and cloning tools are much better than this one. Check another way: a code word, or hang up and call back.</p>' +
            '<p><b>Question 9:</b> a few seconds of your voice is enough to work with, so think before posting long videos or voice messages publicly, keep accounts private when you can, and have a family code word ready.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including Questions 4 and 5 from the role-play.',
        'All four checks are done, with notes added where you missed something.',
        'Your voice model is trained, the tests table is filled in, and Questions 8 and 9 are answered.',
        'The Think about it question and the exit ticket (Question 10) are answered.'
      ]
    },
    {
      n: 14, title: 'When Privacy Breaks', key: 'u4l14', status: 'ready', gems: ['audit'],
      q: 'What happens when your information ends up in the wrong hands?',
      plan: [
        ['Warm-up: One Post, Three Clues', 3], ['Read This First: When Information Gets Loose', 6], ['Part 1: Footprint Trace', 10],
        ['Part 2: When It Happens for Real', 9], ['Part 3: Privacy Investigator (real websites)', 12], ['Wrap Up', 2]
      ],
      checks: [
        {
          label: 'Check: Footprint Trace', when: 'after the footprint table and Questions 2 to 4',
          html: '<p><b>Warm-up:</b> a stranger knows Theo just turned 15, his first dog’s name (a common security question), and his house number 2217.</p>' +
            '<table><tr><th>Post</th><th>What a stranger learns</th></tr>' +
            '<tr><td>1 · Bio</td><td>First name, jersey #4, his school, graduating ’29 (so he’s a freshman), his town.</td></tr>' +
            '<tr><td>2 · June</td><td>Exactly where he’ll be every Tuesday and Thursday, 6 to 8 p.m.</td></tr>' +
            '<tr><td>3 · August</td><td>Confirms his school and what it looks like.</td></tr>' +
            '<tr><td>4 · Mom’s comment</td><td>His last name (Marsh), his mom’s account, his exact birthday (March 9).</td></tr>' +
            '<tr><td>5 · October</td><td>His street (Oak St). With the house number, his full address.</td></tr>' +
            '<tr><td>6 · December</td><td>The family is away December 20 to 27, so the house will be empty.</td></tr></table>' +
            '<p><b>Question 3:</b> the warm-up gives his first pet (Biscuit), and post 4 gives his birthday. ' +
            '<b>Question 4:</b> a good rewrite keeps the fun and drops one detail, like posting the cruise photo after they get home.</p>'
        },
        {
          label: 'Check: Which Law Applies?', when: 'after the table and Question 5',
          html: '<table><tr><th>#</th><th>Answer</th><th>Why, or what to do instead</th></tr>' +
            '<tr><td>1 · Game app sells kids’ voices</td><td>COPPA</td><td>An app for kids under 13 collecting personal information without parent permission.</td></tr>' +
            '<tr><td>2 · Test scores on the door</td><td>FERPA</td><td>Test scores are school records. A school can’t share them with other families.</td></tr>' +
            '<tr><td>3 · Credit card in a 10-year-old’s name</td><td>Neither</td><td>It’s identity theft. Freeze the child’s credit with all three bureaus and report it at IdentityTheft.gov.</td></tr>' +
            '<tr><td>4 · Parents ask for the discipline file</td><td>FERPA</td><td>Until a student turns 18, parents can see their child’s school records.</td></tr>' +
            '<tr><td>5 · Address posted in a group chat</td><td>Neither</td><td>Report it to the platform and a trusted adult or the school. Threats can be a crime.</td></tr>' +
            '<tr><td>6 · People-search site lists a teacher</td><td>Neither</td><td>These sites are usually legal. Send an opt-out request, and check back later.</td></tr></table>' +
            '<p><b>Question 5:</b> COPPA doesn’t really protect Maya. It applies when an app knows a user is under 13, and she said she was 13.</p>'
        },
        {
          label: 'Check: Privacy Investigator', when: 'after the harms map and Questions 6 and 7',
          html: '<p><b>Harms map:</b> answers will vary. Good ones tie each harm to a post. Money: his birthday and first pet answer security questions. Safety: practice times and the empty house over break. Reputation and emotional: a stranger or classmate could use any of it to embarrass or scare him.</p>' +
            '<p><b>Question 6:</b> most browsers come back with a <b>unique</b> (or nearly unique) fingerprint. Without you typing anything, the site can see things like your browser and version, operating system, screen size, time zone, language and fonts. Put together, those can track you even without cookies.</p>' +
            '<p><b>Question 7:</b> warning signs include calls from debt collectors, being turned down for government benefits, a letter from the IRS, or being turned down for a student loan. Parents can freeze credit for kids under 16; <b>a 16- or 17-year-old can ask for the freeze themselves</b>. It’s free.</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including the harms map and Questions 6 and 7.',
        'All three checks are done, with notes added where you missed something.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 15, title: 'Security Audit Report', key: 'u4l15', status: 'ready', gems: ['audit'],
      q: 'How safe is my data, and what am I trading for convenience?',
      plan: [
        ['Warm-up: Which Sheet Goes on the Fridge?', 4], ['Part 1: Translate the Jargon', 3],
        ['Part 2: Build the Fridge Sheet with your group', 13], ['Part 3: Rehearse your 1-minute briefing', 4],
        ['Part 4: Client Briefings (whole class)', 15], ['Part 5: Final Reflection (Project Guide)', 5]
      ],
      checks: [
        {
          label: 'Check: Which Sheet?', when: 'after Question 1',
          html: '<p><b>Sheet B</b> is the one that protects the family, even though Sheet A has more information.</p>' +
            '<table><tr><th>Sheet B</th><th>Sheet A</th></tr>' +
            '<tr><td>Big text you can read from across the kitchen</td><td>One small paragraph nobody will finish</td></tr>' +
            '<tr><td>Only 3 steps, so it isn’t overwhelming</td><td>Nine things at once, so the family does nothing</td></tr>' +
            '<tr><td>Says who does each step (Marcus, Rose, Jaden)</td><td>Never says who should do what</td></tr>' +
            '<tr><td>Plain words anyone at dinner would say</td><td>Jargon like “endpoints” and “attack surface”</td></tr>' +
            '<tr><td>Has a short scam plan</td><td>Buries the scam advice in the middle</td></tr></table>' +
            '<p>Any three of these differences is a strong answer.</p>'
        },
        {
          label: 'Check: Plain Words', when: 'after the jargon table',
          html: '<p>Your wording will be different. Look for one short line that starts with an action word.</p>' +
            '<table><tr><th>Consultant says…</th><th>Plain version</th></tr>' +
            '<tr><td>Enable multi-factor authentication on your email account.</td><td>Turn on the extra login code for your email.</td></tr>' +
            '<tr><td>Disable remote management and change the router’s default admin credentials.</td><td>Change the Wi-Fi box’s password and turn off remote access.</td></tr>' +
            '<tr><td>Implement a backup strategy for irreplaceable data.</td><td>Save a second copy of Grandma’s photos somewhere else.</td></tr>' +
            '<tr><td>Establish a verification protocol for unsolicited calls requesting money.</td><td>If a call asks for money, hang up and call the person back.</td></tr></table>'
        }
      ],
      finish: [
        'Question 1, the jargon table, the Steal One Idea card (3 groups) and Question 2 are done.',
        'Both checks are done, with notes added where you missed something.',
        'Your Fridge Sheet is shared with your teacher, and its link is in Part 7 of the Project Guide.',
        'Your group answered Question 13 with two exhibits, and you wrote your own Question 14.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 16, title: 'Scams That Target Your Money', key: 'u4l16', status: 'ready',
      q: 'Who would try to scam a teenager, and how?',
      plan: [
        ['Warm-up: Would You Take This Job?', 3], ['Read This First: Scams Want Your Money Too', 6], ['Part 1: Scam Lab', 12],
        ['Part 2: Read the Real Warnings (FTC)', 10], ['Part 3: Warn a Younger Student', 10], ['Wrap Up', 2]
      ],
      checks: [
        {
          label: 'Check: Scam Lab', when: 'after the Scam Lab table and Questions 2 and 3',
          html: '<table><tr><th>Message</th><th>Answer and red flags</th><th>What to do</th></tr>' +
            '<tr><td>A · Rating products</td><td><b>Scam (task scam).</b> Pay to get paid, too good to be true, a stranger out of nowhere.</td><td>Don’t reply. Never pay to get paid. Delete and block.</td></tr>' +
            '<tr><td>B · Free game coins</td><td><b>Scam.</b> Asks for your login, fake urgency (“before midnight”), too good to be true.</td><td>Close it. Never type your password anywhere but the real game or app.</td></tr>' +
            '<tr><td>C · Bike overpayment</td><td><b>Scam (overpayment).</b> “Accidental” extra money, send it back with a gift card, hurry.</td><td>Don’t send anything. Tell an adult, and contact the app or bank. The payment will probably bounce.</td></tr>' +
            '<tr><td>D · Brand ambassador</td><td><b>Scam (advance fee).</b> Pay $40 first to get “free” clothes.</td><td>Don’t pay. Real brands don’t charge you to work with them.</td></tr>' +
            '<tr><td>E · Pizza shop job</td><td><b>Real.</b> A local business you can visit, its own website, no fee, apply in person.</td><td>Apply in person or on the shop’s real website.</td></tr>' +
            '<tr><td>F · Game trade</td><td><b>Scam (trade scam).</b> “You go first, I promise” from someone you don’t know.</td><td>Only use the game’s official trade system, or don’t trade.</td></tr>' +
            '<tr><td>G · Move money for a “cousin”</td><td><b>Scam (money mule).</b> Easy money for moving someone else’s money.</td><td>Say no, block them and tell a trusted adult.</td></tr>' +
            '<tr><td>H · “Wrong person” payment</td><td><b>Scam.</b> Pressure to send money back yourself. The first payment may be from a stolen card and get pulled back later.</td><td>Don’t send money back. Tell an adult and contact the app’s support. A real sender can cancel it through the app.</td></tr></table>' +
            '<p><b>Question 2:</b> “pay to get paid” and pressure to hurry show up most. Rushing you means you don’t stop to think or ask someone.</p>' +
            '<p><b>Question 3:</b> a money mule can get in legal trouble even without knowing the money was stolen. The bank can close your account, and you may have to pay back the full amount.</p>'
        },
        {
          label: 'Check: Real Warnings', when: 'after Questions 4 and 5',
          html: '<p><b>Question 4:</b> answers depend on the alert you picked. A strong answer names the alert, explains the trick in your own words (for example, a “recruiter” who sends a fake check, or a reshipping “job”) and names a red flag like pay to get paid or a message out of nowhere.</p>' +
            '<p><b>Question 5:</b> the FTC says a money mule can (1) get in legal trouble even if they didn’t know the money was stolen, (2) have to pay the bank back the full amount if a check turns out to be fake, plus fees, or have their account closed. Money sent with gift cards or wire transfers is almost impossible to get back.</p>' +
            '<p><b>Part 3 warning:</b> a strong warning has a name a 7th grader gets, how it works, one red flag and what to do, in 60 to 100 words. For Question 7, any honest comparison is fine, including “Gemini made it shorter but changed a fact.”</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including all 8 messages and your warning.',
        'Both checks are done, with notes added where you missed something.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 17, title: 'Online Actions, Real Consequences', key: 'u4l17', status: 'ready',
      q: 'When does a joke online become a crime?',
      plan: [
        ['Warm-up: Just a Joke?', 3], ['Read This First: The Internet Isn’t a Joke-Free Zone', 6], ['Part 1: A Real Case', 8],
        ['Part 2: You Be the Judge', 12], ['Part 3: The Upstander Plan', 10], ['Wrap Up', 2]
      ],
      checks: [
        {
          label: 'Check: A Real Case', when: 'after Questions 2 and 3',
          html: '<p><b>Question 2:</b> he (1) posted a threat at all, (2) made a fake account, (3) used a real classmate’s name, (4) used a school Chromebook that could be traced back to him, and (5) did it just to get out of school.</p>' +
            '<p><b>Question 3:</b> the classmate whose name was used (people thought it was them), students and families who were scared, teachers and staff, police who had to respond, and the student himself and his family, who now face felony charges.</p>'
        },
        {
          label: 'Check: You Be the Judge', when: 'after the table and Question 4',
          html: '<p>Your ratings don’t have to match exactly. Look for the same kinds of problems.</p>' +
            '<table><tr><th>#</th><th>What it could break</th><th>Serious?</th><th>A good bystander move</th></tr>' +
            '<tr><td>1 · Jordan posts from her account</td><td><b>Computer trespass</b> (using an account without permission), plus impersonation and school discipline.</td><td>3–4</td><td>Tell her so she can change her password. Tell Jordan to delete it.</td></tr>' +
            '<tr><td>2 · Fake teacher account</td><td><b>Impersonation</b>, school discipline, and possibly harassment.</td><td>3–4</td><td>Don’t follow or share it. Report the account and tell a school adult.</td></tr>' +
            '<tr><td>3 · “Don’t come to school Friday”</td><td>A possible <b>threat</b>. Police and the school have to treat it as real.</td><td><b>5</b></td><td>Don’t forward it to friends. Tell a school adult right away and let them decide.</td></tr>' +
            '<tr><td>4 · Fake AI picture</td><td>Harassment and school discipline. If the fake picture is sexual, it’s a federal crime under the TAKE IT DOWN Act.</td><td>4–5</td><td>Don’t share it. Report it and tell a trusted adult. Check on the classmate.</td></tr>' +
            '<tr><td>5 · Posting private messages</td><td>Usually not a crime, but it’s bullying and can bring school discipline. It breaks trust.</td><td>2–3</td><td>Don’t share it. Ask Mia to take it down and support the friend.</td></tr>' +
            '<tr><td>6 · Private photo of a 15-year-old</td><td>A serious crime. Every forward is a new crime, even between teens.</td><td><b>5</b></td><td>Don’t open, save or forward it. Tell a trusted adult right away and report it. An adult can help with Take It Down.</td></tr></table>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including the warm-up ratings and the You Be the Judge table.',
        'Both checks are done, with notes added where you missed something.',
        'Your upstander plan has three steps you could really do.',
        'The Think about it question is answered.'
      ]
    },
    {
      n: 18, title: 'Hooked by Design', key: 'u4l18', status: 'ready',
      q: 'Are your apps designed to help you or to hook you?',
      plan: [
        ['Warm-up: Make a Guess', 3], ['Read This First: You Are the Product', 6], ['Part 1: Spot the Pattern', 10],
        ['Part 2: Real Case: Fortnite and the $245 Million Refund', 8], ['Part 3: Audit an App You Use', 8], ['Part 4: Honest Redesign', 6], ['Wrap Up', 2]
      ],
      checks: [
        {
          label: 'Check: Spot the Pattern', when: 'after the table and Questions 2 and 3',
          html: '<p><b>Warm-up:</b> <b>46%</b> of U.S. teens said they are online almost constantly (Pew Research Center, 2024). Don’t change your guess.</p>' +
            '<table><tr><th>Screen</th><th>Trick</th><th>How it gets you</th></tr>' +
            '<tr><td>A · “Only 2 left!”</td><td><b>Fake urgency</b> and fake scarcity (“14 people are looking” is fake social proof)</td><td>Makes you buy before you think.</td></tr>' +
            '<tr><td>B · Notifications pop-up</td><td><b>Confirmshaming</b></td><td>Saying no is made to feel bad, and the yes button is bigger.</td></tr>' +
            '<tr><td>C · Next video in 3 seconds</td><td><b>Infinite scroll and autoplay</b></td><td>There’s never a natural stopping point.</td></tr>' +
            '<tr><td>D · 87-day streak</td><td><b>Streak</b> (plus fake urgency)</td><td>You open the app to avoid losing something, not because you want to.</td></tr>' +
            '<tr><td>E · Gem packs</td><td><b>Currency confusion</b></td><td>The item costs more than any one pack, so you buy two and have gems left over.</td></tr>' +
            '<tr><td>F · Canceling a trial</td><td><b>Hard to cancel</b></td><td>So many steps that people give up and keep paying.</td></tr>' +
            '<tr><td>G · Mystery crate</td><td><b>Variable rewards</b> (a loot box)</td><td>You never know when the rare one comes, so you keep opening.</td></tr>' +
            '<tr><td>H · “Rate us” every time</td><td><b>Nagging</b></td><td>There’s no “no” button, so it asks until you give in.</td></tr></table>' +
            '<p><b>Question 3:</b> any real type from deceptive.design that isn’t in the table, like hidden costs, preselection, disguised ads or sneaking, with what it does.</p>'
        },
        {
          label: 'Check: The Fortnite Case', when: 'after Questions 4 and 5',
          html: '<p><b>Question 4:</b> any trick with a reason. Many people pick buying with one button and no confirmation, because kids could spend a parent’s money by accident, or locking accounts, because players lost things they had already paid for.</p>' +
            '<p><b>Question 5:</b> Epic lost $245 million, the trust of players and parents, and its reputation. It also got over a million complaints and had to change how its store works.</p>' +
            '<p><b>Parts 3 and 4:</b> answers depend on your app. A strong audit uses two real features as evidence, and a strong redesign names the trick, the honest version and what the company gives up (usually some time or money from users).</p>'
        }
      ],
      finish: [
        'Every part of your guide is filled in, including the app audit and your honest redesign.',
        'Both checks are done, with notes added where you missed something.',
        'The Think about it question is answered.'
      ]
    }
  ]
});
