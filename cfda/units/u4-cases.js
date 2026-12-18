// Unit 4 Security Audit: the Hollis Family Case File, shown on the Unit 4 pages of the class website.
// Made from the Drive doc "(Case File) Unit 4 Security Audit: Hollis Family". Edit both if a detail changes.
// single: true = one case file for everyone (no client picker). lessons: which exhibits each lesson page shows.
COURSE.caseFiles = COURSE.caseFiles || {};
COURSE.caseFiles[4] = {
 "title": "The Hollis Family",
 "project": "Security Audit",
 "single": true,
 "label": "The Hollis family",
 "boxTitle": "Hollis family case file",
 "lessonBoxTitle": "Hollis case file: what you need today",
 "note": "The Hollis family, their accounts and every company in this file are made up. Any passwords shown are fake.",
 "intro": "<p><b>Your role:</b> Your group is a team of security consultants. The Hollis family hired you because “weird stuff keeps happening” with their accounts and devices. They gave you everything in this file.</p><p><b>Your job:</b> Find what is putting this family at risk, decide what matters most, and recommend fixes they will actually use.</p><div class=\"note\"><b>What your group will deliver</b><ul style=\"margin:6px 0 0;padding-left:20px\"><li><b>Risk table:</b> the family’s top 5 vulnerabilities, ranked by how likely they are and how much harm they could do.</li><li><b>Recommendations:</b> a fix for each vulnerability, with the tradeoff stated (for example, “more secure, but slower to log in”).</li><li><b>Privacy section:</b> what the family’s apps and devices collect openly, and what they collect or figure out behind the scenes.</li><li><b>Copyright explanation:</b> a short, respectful explanation to the family of the copyright problems in this file.</li></ul></div><p><b>How to use this file:</b> Each lesson tells you which exhibits to read. Some problems are obvious; others hide in small details, like a setting, a date or a web address. Not everything here is a problem. Part of your job is deciding what is <i>not</i> worth worrying about.</p>",
 "used": {
  "A": "1, 3, 6",
  "B": "5, 6",
  "C": "4, 6",
  "D": "1, 4",
  "E": "2",
  "F": "2",
  "G": "2, 3",
  "H": "3, 12",
  "I": "11, 12",
  "J": "11, 12",
  "K": "5, 7, 9",
  "L": "7, 14",
  "M": "8, 9",
  "N": "8, 13, 14",
  "O": "8, 14",
  "P": "13"
 },
 "unitIds": [
  "family"
 ],
 "lessons": {
  "1": [
   "family",
   "A",
   "D"
  ],
  "2": [
   "E",
   "F",
   "G"
  ],
  "3": [
   "A",
   "G",
   "H"
  ],
  "4": [
   "C",
   "D"
  ],
  "5": [
   "B",
   "K"
  ],
  "6": [
   "A",
   "B",
   "C"
  ],
  "7": [
   "K",
   "L"
  ],
  "8": [
   "M",
   "N",
   "O"
  ],
  "9": [
   "K",
   "M"
  ],
  "11": [
   "I",
   "J"
  ],
  "12": [
   "H",
   "I",
   "J"
  ],
  "13": [
   "N",
   "P"
  ],
  "14": [
   "L",
   "N",
   "O"
  ],
  "10": [],
  "15": []
 },
 "lessonNotes": {
  "10": "Today you can use any exhibit. Open the whole case file below.",
  "15": "Today you can use any exhibit. Open the whole case file below."
 },
 "clients": [
  {
   "n": 1,
   "name": "The Hollis family",
   "card": "The Hollis family",
   "budget": "",
   "about": "",
   "exhibits": [
    {
     "id": "family",
     "label": "Meet the Hollis family",
     "title": "Meet the Hollis family",
     "html": "<p>Five people live in the Hollis house. Here is what they told you in their first meeting.</p><table><tr><th>Person</th><th>About them</th><th>In their own words</th></tr><tr><td><b>Marcus Hollis</b><br>Dad, 46</td><td>Works from home in sales. Handles the family’s banking and set up most of the smart devices. Runs before work with a fitness app.</td><td><i>“I use one good password for everything so I don’t get locked out. Who would want to hack a regular guy like me?”</i></td></tr><tr><td><b>Dana Hollis</b><br>Mom, 44</td><td>Nurse who works night shifts. Runs a small online candle shop, Wick &amp; Ember, from the shared family computer. Worries most about the kids.</td><td><i>“I’m careful with passwords. I just don’t have time to read every message closely when I’m exhausted after a shift.”</i></td></tr><tr><td><b>Jaden Hollis</b><br>Son, 16</td><td>Built his own gaming PC. Streams and posts gaming videos where he talks the whole time. Plays basketball (#12) for Westfield High.</td><td><i>“Everyone downloads movies for free. And antivirus slows my games down, so I turned it off. I know what I’m doing.”</i></td></tr><tr><td><b>Lily Hollis</b><br>Daughter, 11</td><td>Sixth grader. Uses a tablet for games, videos and chatting with friends. Her parents installed a monitoring app after a stranger messaged her in a game.</td><td><i>“All my friends have accounts on the video app. I just said I was 13.”</i></td></tr><tr><td><b>Rose Hollis</b><br>Grandma, 72</td><td>Marcus’s mother. Moved in last year. Uses an older laptop for email, social media and the family photo collection. Very trusting on the phone.</td><td><i>“All of our family pictures are on my laptop. Forty years of them. That computer is precious to me.”</i></td></tr></table>"
    },
    {
     "id": "A",
     "title": "Household devices",
     "html": "<p>Marcus made this list for you. The notes column is in his words.</p><table><tr><th>Owner</th><th>Device</th><th>Lock / sign-in</th><th>Notes</th></tr><tr><td>Marcus</td><td>Work laptop</td><td>Password + work app code</td><td>My company manages it. It updates itself.</td></tr><tr><td>Marcus</td><td>Android phone</td><td>None</td><td>Turned the lock screen off. Unlocking 80 times a day was driving me crazy. I keep hitting “remind me later” on updates.</td></tr><tr><td>Dana</td><td>iPhone</td><td>Face unlock + 6-digit code</td><td>Updates install automatically overnight.</td></tr><tr><td>Shared</td><td>Family desktop computer</td><td>No password</td><td>Everyone uses it. Dana runs the candle shop from it and stays logged in to the shop and the bank.</td></tr><tr><td>Jaden</td><td>Gaming PC (built himself)</td><td>Password</td><td>See Exhibit H.</td></tr><tr><td>Jaden</td><td>Phone</td><td>4-digit PIN: 1212</td><td>His jersey number, twice.</td></tr><tr><td>Lily</td><td>Tablet</td><td>4-digit PIN</td><td>Has the FamilyGuard monitoring app. See Exhibit L.</td></tr><tr><td>Rose</td><td>Laptop, about 9 years old, Windows 10</td><td>Password: Rose1952</td><td>Only copy of the family photos. Never backed up. She says it “keeps asking to upgrade” but it’s too old. See Exhibit G.</td></tr><tr><td>Shared</td><td>Smart TV</td><td>None</td><td>Signed in to all our streaming accounts.</td></tr><tr><td>Shared</td><td>Smart speaker (kitchen)</td><td>Voice</td><td>Voice shopping is turned on so we can reorder groceries. Lily ordered $60 of toys with it once.</td></tr><tr><td>Shared</td><td>PorchCam video doorbell</td><td>Marcus’s account</td><td>See Exhibit K.</td></tr><tr><td>Shared</td><td>Smart thermostat</td><td>Marcus’s account</td><td>Works great. Lowered our heating bill.</td></tr></table>"
    },
    {
     "id": "B",
     "title": "Home Wi-Fi router settings",
     "html": "<p>Screenshot of the router’s settings page, typed out by Jaden.</p><table><tr><td><b>Router model</b></td><td>NetLink AC1200 (bought 2015)</td></tr><tr><td><b>Router admin username / password</b></td><td>admin / admin (never changed from the factory setting)</td></tr><tr><td><b>Firmware last updated</b></td><td>June 2019</td></tr><tr><td><b>Network name</b></td><td>Hollis_Home</td></tr><tr><td><b>Wi-Fi password</b></td><td>hollis2015 (also printed on a card on the fridge for guests)</td></tr><tr><td><b>Wi-Fi security</b></td><td>WPA2 (encrypted)</td></tr><tr><td><b>Guest network</b></td><td>Off</td></tr><tr><td><b>Remote management (change settings from outside the home)</b></td><td>On</td></tr><tr><td><b>Devices connected</b></td><td>14, all on the same network (phones, computers, TV, speaker, doorbell, thermostat, and 2 devices nobody recognizes)</td></tr></table>"
    },
    {
     "id": "C",
     "title": "Marcus’s “PASSWORDS” note",
     "html": "<p>A note saved in the Notes app on Marcus’s phone (the phone with no lock screen).</p><div class=\"msg\"><b>PASSWORDS</b><br>email: marcus.hollis@... — Brutus2009!<br>Lakeshore CU (bank): mhollis46 — Brutus2009!<br>ShopRight: Brutus2009!<br>FitTrack: Brutus2009!<br>PorchCam doorbell: Brutus2009!<br>thermostat: Brutus2009!<br>work: Brutus2009!! (they made me add another one)<br>streaming: Brutus2009<br><i>Brutus = our old dog. 2009 = year we got him.</i><br>Bank makes me type a code from a text. Nothing else does, thank goodness.</div><p><b>Also from the interview:</b> Dana uses long passphrases, different for each account, and writes them in a paper notebook in her nightstand. Her email and the candle shop use codes sent by text. She has heard of password managers but says, “If the password manager gets hacked, then they have everything.”</p>"
    },
    {
     "id": "D",
     "title": "Data breach notice from FitTrack",
     "html": "<p>An email Marcus received in March 2026. He says he “skimmed it and moved on.”</p><div class=\"msg\"><b>From:</b> FitTrack Support &lt;support@fittrack-app.com&gt;<br><b>Subject:</b> Notice of a security incident involving your account</div><div class=\"msg\">Hi Marcus,<br><br>We are writing to let you know about a security incident. On February 21, 2026, an unauthorized party gained access to one of our databases. The information involved included names, email addresses, birthdates, saved running routes and scrambled (hashed) passwords. Payment information was not affected.<br><br>Out of caution, we recommend that you change your FitTrack password, and change the password on any other account where you used the same password.<br><br>You do not need to click any link in this email. To change your password, open the FitTrack app and go to Settings &gt; Account.<br><br>The FitTrack Team</div><p><b>Note:</b> Marcus did not change any passwords. His FitTrack account is public and shows his running routes. Every route starts and ends at the Hollis house, usually at 5:30 a.m.</p>"
    },
    {
     "id": "E",
     "title": "The email Marcus clicked",
     "html": "<p>The family banks at Lakeshore Credit Union. Its real website is <b>lakeshorecu.org</b>. Marcus received this email three weeks ago.</p><div class=\"msg\"><b>From:</b> Lakeshore Credit Union &lt;security@lakeshore-cu-alerts.com&gt;<br><b>To:</b> marcus.hollis@...<br><b>Subject:</b> URGENT: Unusual sign-in detected - Action Required</div><div class=\"msg\">Dear Valued Member,<br><br>We detected a sign-in to your online banking account from a new device in Columbus, Ohio. If this was not you, your account may be compromised.<br><br>For your protection, your account will be <b>locked within 24 hours</b> unless you verify your identity.<br><br><b>[ VERIFY MY ACCOUNT ]</b><br>(the button links to: lakeshorecu-verify.net/login)<br><br>Thank you for being a valued member.<br>Lakeshore Credit Union Security Team</div><p><b>Marcus’s note:</b> <i>“I panicked and clicked it. I typed in my username and password, then it asked for my debit card number and that seemed weird, so I closed it. Nothing has happened since, so I figured it was fine. I didn’t tell Dana.”</i></p>"
    },
    {
     "id": "F",
     "title": "The text Dana received",
     "html": "<p>Dana got this text at 3:12 a.m. during a night shift. She was expecting a delivery of wax and wicks for her candle shop.</p><div class=\"msg\"><b>From:</b> +1 (517) 555-0148<br><br>ParcelPoint: Your package #PP44719 could not be delivered due to an incomplete address. Please update your details within 12 hrs or it will be returned: parcelpt-redelivery.co/update</div><p><b>Dana’s note:</b> <i>“I think I tapped it, saw a form asking for a $1.99 redelivery fee, and then got called to a patient. I honestly can’t remember if I typed anything in.”</i></p>"
    },
    {
     "id": "G",
     "title": "Grandma Rose’s computer incident",
     "html": "<p>Dana wrote down what happened last month.</p><div class=\"msg\">Rose was looking up a recipe when a full-screen warning popped up with a loud alarm sound. It said “WINDOWS DEFENDER ALERT: Your computer is infected with 5 viruses. Do not shut down. Call Microsoft Support at 1-888-555-0193.”<br><br>She called. A friendly man said he was from Microsoft. He had her download a program so he could “take control and clean the viruses.” She watched her mouse move by itself for 20 minutes. He said the computer was fixed and charged $299 to her credit card for a “lifetime protection plan.”<br><br>When I got home I unplugged the laptop from the internet. Rose canceled the credit card. She is using the laptop again now. We never changed any of her passwords, and that remote control program might still be on there. I don’t know how to check.<br><br>Also: Rose’s laptop runs Windows 10. A message keeps saying it no longer gets security updates, but the laptop is too old to upgrade.</div>"
    },
    {
     "id": "H",
     "title": "Jaden’s gaming PC and downloads",
     "html": "<p>What you found when Jaden let you look at his computer.</p><table><tr><td><b>User account</b></td><td>Administrator (full control over the computer)</td></tr><tr><td><b>Antivirus</b></td><td>Turned off “because it slows down games”</td></tr><tr><td><b>Recent downloads</b></td><td>Midnight_Circuit_2026_HD.mp4 (from freemoviezone site)<br>FastFlix_Downloader_Setup.exe<br>SkyRaid_Full_Game_CRACKED.zip<br>Driver_Update_Tool.exe (from a pop-up ad)</td></tr><tr><td><b>Browser extensions</b></td><td>“SearchBoost” (Jaden doesn’t remember installing it)</td></tr><tr><td><b>What Jaden noticed</b></td><td>His browser home page changed by itself, he gets more pop-ups, and the fan runs loud even when he isn’t gaming.</td></tr></table>"
    },
    {
     "id": "I",
     "title": "Copyright notice from the internet provider",
     "html": "<p>A letter emailed to Marcus, who pays for the family’s internet.</p><div class=\"msg\"><b>From:</b> Midwest Fiber Account Services<br><b>Subject:</b> Notice of Claimed Copyright Infringement on Your Account</div><div class=\"msg\">Dear Marcus Hollis,<br><br>Midwest Fiber has received a notice from a copyright holder stating that a device using your internet connection shared the copyrighted film <i>Midnight Circuit</i> on September 28, 2026, without permission.<br><br>This is your <b>first notice</b>. We are not taking action against your account at this time. However, under our terms of service, repeated notices may result in your internet service being slowed or suspended. Copyright holders may also choose to take legal action on their own.<br><br>Please make sure everyone using your connection understands that sharing copyrighted material without permission is against the law.<br><br>Midwest Fiber</div><p><b>Jaden’s reaction:</b> <i>“I didn’t share anything. I just downloaded it. How is that sharing?”</i></p>"
    },
    {
     "id": "J",
     "title": "Dana’s candle shop listing",
     "html": "<p>A listing from Wick &amp; Ember, Dana’s online candle shop.</p><div class=\"msg\"><b>Cozy Cabin Candle · $18</b><br><br><b>Photos:</b> 4 photos of cozy living rooms with fireplaces. Dana found them on an image search and “they were just sitting there online.” One still has a photographer’s watermark in the corner.<br><br><b>Shop video:</b> A 30-second ad of Dana pouring candles, set to a popular song currently on the radio.<br><br><b>Description:</b> “Hand-poured soy candle. Smells like a weekend at the lake. Made with love in Michigan.”<br><br><b>Shop logo:</b> Dana drew it herself.</div>"
    },
    {
     "id": "K",
     "title": "PorchCam doorbell settings",
     "html": "<p>Settings screen from the PorchCam app on Marcus’s phone.</p><table><tr><td><b>Account sign-in</b></td><td>Marcus’s email + Brutus2009!</td></tr><tr><td><b>Two-step verification</b></td><td>Off</td></tr><tr><td><b>Shared users</b></td><td>Marcus, Dana, Jaden, and “Uncle Ray” (Marcus’s brother, added during a visit two years ago)</td></tr><tr><td><b>Motion recording</b></td><td>On</td></tr><tr><td><b>Audio recording</b></td><td>On</td></tr><tr><td><b>Camera view</b></td><td>Front porch, the public sidewalk, and the neighbors’ driveway across the street</td></tr><tr><td><b>Video storage</b></td><td>Saved to PorchCam’s cloud for 60 days</td></tr><tr><td><b>End-to-end encryption</b></td><td>Available, but off (turning it on disables some features, like viewing clips on the PorchCam website)</td></tr><tr><td><b>Share clips with the Neighbors app</b></td><td>On</td></tr><tr><td><b>Allow requests for video from local police</b></td><td>On (this was the default setting)</td></tr></table><p><b>From the interview:</b> Marcus loves the doorbell. It helped the family catch a package thief last winter. The neighbors across the street recently asked him whether it records their driveway.</p>"
    },
    {
     "id": "L",
     "title": "Lily’s tablet and the FamilyGuard app",
     "html": "<p>Last spring, an adult stranger sent Lily friendly messages in a game and asked for photos. Lily told Dana, and Dana installed FamilyGuard. Here is what it does.</p><table><tr><td><b>Reads all of Lily’s messages</b></td><td>On</td></tr><tr><td><b>Tracks location</b></td><td>On, all the time</td></tr><tr><td><b>Takes a screenshot every 10 minutes</b></td><td>On</td></tr><tr><td><b>Where the data goes</b></td><td>Stored on FamilyGuard’s servers so parents can view it in an app</td></tr><tr><td><b>Does Lily know?</b></td><td>She knows her parents can see her location. She does not know about the messages or the screenshots.</td></tr></table><p><b>Also:</b> Lily signed up for a popular video-sharing app by entering a birth year that made her 13. The app’s rules say users must be 13 or older.</p>"
    },
    {
     "id": "M",
     "title": "App permissions on family devices",
     "html": "<p>Permissions each app has been given. Permissions in <b>bold</b> are set to “always,” even when the app is closed.</p><table><tr><th>App</th><th>Device</th><th>What the app does</th><th>Permissions granted</th></tr><tr><td>Pixel Pets</td><td>Lily</td><td>Free game where you care for a cartoon pet</td><td><b>Location</b>, microphone, camera, contacts</td></tr><tr><td>Bright Flashlight Free</td><td>Rose</td><td>Turns on the phone’s light</td><td><b>Location</b>, contacts, phone calls, camera</td></tr><tr><td>FitTrack</td><td>Marcus</td><td>Tracks runs on a map</td><td><b>Location</b>, motion and fitness, contacts</td></tr><tr><td>Sunny Weather</td><td>Dana</td><td>Local forecast</td><td><b>Precise location</b></td></tr><tr><td>ShopRight</td><td>Dana</td><td>Online shopping</td><td>Location while using, notifications</td></tr><tr><td>FreshMart Rewards</td><td>Dana</td><td>Grocery store loyalty card and coupons; tracks every item the family buys</td><td><b>Location</b>, Bluetooth, notifications</td></tr><tr><td>Camera</td><td>Jaden</td><td>Built-in camera; saves location inside every photo</td><td>Location while using, camera, microphone</td></tr><tr><td>Video-sharing app</td><td>Lily</td><td>Short videos; recommends videos based on what you watch and how long you watch</td><td>Camera, microphone, contacts, photos</td></tr></table><p><b>From the interview:</b> Dana noticed that after she bought a pregnancy test for a coworker at FreshMart, she started getting baby product coupons in the app. “I never told them anything,” she said.</p>"
    },
    {
     "id": "N",
     "title": "Social media posts",
     "html": "<p>Public posts from family members’ accounts. Anyone can see them.</p><table><tr><th>Who</th><th>Post</th></tr><tr><td><b>Jaden</b><br><span class=\"small\">public account · 2,400 followers</span></td><td>“Lake house ALL WEEK 🌊 finally getting out of here.” (Posted the first day of the trip, tagged with the family’s town.)</td></tr><tr><td><b>Jaden</b><br><span class=\"small\">gaming videos</span></td><td>Over 200 videos of Jaden playing games and talking the whole time. Several are 2 to 3 hours long.</td></tr><tr><td><b>Jaden</b></td><td>Photo in his #12 Westfield High jersey in front of the house. The house number is visible.</td></tr><tr><td><b>Dana</b></td><td>“First day of 6th grade for my baby girl!” Photo of Lily in front of the Westfield Middle School sign.</td></tr><tr><td><b>Lily</b><br><span class=\"small\">username: lily.hollis.2015</span></td><td>Dance videos filmed in her bedroom.</td></tr><tr><td><b>Rose</b></td><td>Shared a quiz: “Your rock band name = your first pet + the street you grew up on!” Rose’s answer: “Pepper Maplewood! 😂” (Rose’s bank security questions are “Name of your first pet” and “Street you grew up on.”)</td></tr></table>"
    },
    {
     "id": "O",
     "title": "People-search website result",
     "html": "<p>Dana searched her own name online and found this on a free people-search website, LookupLane.</p><div class=\"msg\"><b>Dana M. Hollis, age 44</b><br><b>Current address:</b> 418 Birchwood Ln (full address shown)<br><b>Phone numbers:</b> 2 listed, including her cell<br><b>Relatives:</b> Marcus Hollis, Rose Hollis, Jaden Hollis<br><b>Past addresses:</b> 3 listed<br><b>Employer:</b> Lakeview Regional Hospital<br><b>Estimated home value and income range:</b> shown<br><br><i>“See full background report for $24.95.” “Want this removed? Submit an opt-out request.”</i></div><p><b>Dana’s question:</b> <i>“I never gave this website anything. How do they know all this? Is this even legal?”</i></p>"
    },
    {
     "id": "P",
     "title": "Voicemail left for Grandma Rose",
     "html": "<p>Rose saved this voicemail. She says, “It was Jaden’s voice. I’d know it anywhere.”</p><div class=\"msg\"><b>Unknown number · 2:47 p.m. · 0:38</b><br><br><i>“Grandma? It’s me, it’s Jaden. I’m in really big trouble. I was in a car accident with my friend and the police are saying I have to pay for the damage right now or they’ll take me in. Please don’t tell Mom and Dad, they’ll kill me. A lawyer is going to call you. He’ll tell you how to pay with gift cards. Please, Grandma, I’m so scared. I love you.”</i></div><p><b>What happened next:</b> A man called 10 minutes later and told Rose to buy $1,500 in gift cards. She drove to the pharmacy. The cashier asked why she needed so many gift cards and suggested she call Jaden first. Jaden was at basketball practice and had no idea what she was talking about. The family does not have a code word or any plan for this.</p>"
    }
   ]
  }
 ]
};
