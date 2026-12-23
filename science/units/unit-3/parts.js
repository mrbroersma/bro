// Unit 3 laid out in parts (trial layout, Dec 2026). The unit page lists the parts; part.html?p=N shows one part day by day.
//   slides / packet: Google file IDs.  guide / groupLab: registry keys (locked until Open is checked).
//   days: title, do (what students do), out (what to have out), slide (first slide of the day), use (buttons: slides, guide, groupLab, packet)
//   draft: true = an outline only, nothing made yet.
window.PARTS = [
  { title: "Was Something New Made?", question: "How do we know when something new was made?", standards: "MS-PS1-2", length: "7 classes, then a quiz",
    slides: "1Ki6VtEd6B4TYI_PFPWJYC9aKRbpFEuczjGrUqGcauy0", packet: "16sSYwrnWjvwP8htIHFVr5qUqH8PZCauldCy86vRAS9c",
    guide: "sci8-u3-p1", groupLab: "sci8-u3-p1-lab",
    targets: ["Use evidence to decide if a chemical reaction happened.", "Tell a physical change from a chemical change.", "Name the reactants and products in a reaction."],
    days: [
      { title: "Two Bags", kind: "Demo + notes", do: "Watch two bags. Decide which one has something new in it. Then start Notes 1.", out: ["Notes Sheet (1-3)", "Chromebook, closed"], slide: 2, use: ["slides", "guide"] },
      { title: "Clue or Not?", kind: "Notes + practice", do: "Finish Notes 1 and learn five signs of a reaction. Then decide which signs are real evidence.", out: ["Notes Sheet (1-3)", "Chromebook"], slide: 7, use: ["slides", "guide"] },
      { title: "The Statue That Changed Color", kind: "Reading", do: "Read about the Statue of Liberty. Find evidence that a new substance formed.", out: ["Reading (1-2)", "Chromebook"], slide: 13, use: ["slides", "guide"] },
      { title: "You Sort It!", kind: "Notes + practice", do: "Take Notes 2. Then sort changes into physical and chemical, and give your reasons.", out: ["Notes Sheet (1-4)", "Chromebook"], slide: 17, use: ["slides", "guide"] },
      { title: "Same Stuff or New Stuff?", kind: "Lab", do: "Run three tests and write your data on paper. After cleanup, your group makes one digital copy.", out: ["Lab pages (1-5, 1-6)", "Goggles", "Chromebook, closed until cleanup is done"], slide: 24, use: ["slides", "groupLab"] },
      { title: "Explain It", kind: "Writing + notes", do: "Use your group’s data to explain what happened. Then take Notes 3.", out: ["Notes Sheet (1-4)", "Chromebook"], slide: 28, use: ["slides", "groupLab", "guide"] },
      { title: "Fix-It Day", kind: "Catch up", do: "Check what you know, get help and finish anything you’re missing.", out: ["Notes Sheet", "Chromebook"], slide: 34, use: ["slides", "guide"] },
      { title: "Quiz 1", kind: "Quiz", do: "The quiz is at the start of class. You can use your Notes Sheet and nothing else. Then we start Part 2.", out: ["Notes Sheet only"], use: [] }
    ],
    vocab: [["Chemical reaction", "Substances rearrange their atoms and form one or more new substances."], ["Precipitate", "A solid that forms when two liquids are mixed."],
      ["Physical change", "A change in form or appearance. No new substance forms."], ["Chemical change", "Atoms rearrange and a new substance forms."],
      ["Reactant", "A substance you start with."], ["Product", "A substance you end with."]],
    verse: "Romans 1:20: God’s invisible qualities have been clearly seen, being understood from what has been made." },
  { title: "Where Do the Atoms Go?", question: "If something new was made, what happened to the old stuff?", standards: "MS-PS1-5, MS-PS1-3", length: "7 classes, then a quiz", draft: true,
    days: ["Quiz 1, then notes: conservation of mass", "Lab: weigh it before and after", "Notes: reading an equation and counting atoms", "Build it with atom models", "Notes and practice: is it balanced?", "Reading: from natural to synthetic materials", "Fix-It Day"] },
  { title: "What Does Heat Do to Particles?", question: "What are the particles doing when something warms up or melts?", standards: "MS-PS1-4", length: "7 classes, then a quiz", draft: true,
    days: ["Quiz 2, then notes: thermal energy, temperature and heat", "Practice: which way does heat flow?", "Notes: states of matter", "Lab: warming up ice", "Graph it, then notes: heating curves", "Particle model: draw and explain your graph", "Fix-It Day"] },
  { title: "Can We Build a Pack That Heats or Cools?", question: "How can we use a reaction to solve a problem?", standards: "MS-PS1-6, MS-ETS1-1 to 1-4", length: "9 classes, with the unit test", draft: true,
    days: ["Quiz 3, then meet your project", "Notes: exothermic and endothermic", "Test small amounts", "Compare ideas and make a plan", "Build and test", "Change one thing and test again", "Share your results", "Unit review", "Unit test"] }
];
