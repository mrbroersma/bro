// Unit 3 laid out in parts (trial layout, Dec 2026). The unit page lists the parts; part.html?p=N shows one part day by day.
//   slides / packet: Google file IDs.  guide / groupLab: registry keys (locked until Open is checked).
//   days: title, do (what students do), out (what to have out), slide (first slide of the day), use (buttons: slides, guide, groupLab, packet)
//   draft: true = an outline only, nothing made yet.
window.PARTS = [
  { title: "Was Something New Made?", question: "How do we know when something new was made?", standards: ["MS-PS1-2"], length: "7 classes, then a quiz",
    slides: "12o8XaveArNK6UUijuemDfqEVZzibS7-7sTuLBbLQzew", packet: "1wgNFR5oeuTOaQDxSVBXWCBOJZlwfihwvxCe2v-oPci4",
    targets: ["Use evidence to decide if a chemical reaction happened.", "Tell a physical change from a chemical change.", "Name the reactants and products in a reaction."],
    days: [
      { title: "Two Bags", kind: "Demo + notes", do: "Watch two bags. Decide which one has something new in it. Then start Notes 1.", out: ["Two Bags (1-2)", "Notes Sheet (1-3)"], slide: 2, use: ["slides"] },
      { title: "Clue or Not?", kind: "Notes + practice", do: "Finish Notes 1 and learn five signs of a reaction. Then decide which signs are real evidence.", out: ["Notes Sheet (1-3)", "Clue or Not? (1-5)"], slide: 7, use: ["slides"] },
      { title: "The Statue That Changed Color", kind: "Reading", do: "Read about the Statue of Liberty. Find evidence that a new substance formed.", out: ["Reading (1-7)", "Reading Questions (1-8)"], slide: 13, use: ["slides"] },
      { title: "You Sort It!", kind: "Notes + practice", do: "Take Notes 2. Then sort changes into physical and chemical, and give your reasons.", out: ["Notes Sheet (1-4)", "You Sort It! (1-6)"], slide: 17, use: ["slides"] },
      { title: "Same Stuff or New Stuff?", kind: "Lab", do: "Run three tests and write your data on your Lab Sheet.", out: ["Directions (1-9)", "Lab Sheet (1-11)", "Goggles"], slide: 24, use: ["slides"] },
      { title: "Explain It", kind: "Writing + notes", do: "Use your data to explain what happened. Then take Notes 3.", out: ["Lab Sheet (1-12)", "Notes Sheet (1-4)", "Practice (1-6)"], slide: 28, use: ["slides"] },
      { title: "Fix-It Day", kind: "Catch up", do: "Check what you know, get help and finish anything you’re missing.", out: ["Fix-It Day (1-10)", "Notes Sheet", "Lab Sheet"], slide: 34, use: ["slides"] },
      { title: "Quiz 1", kind: "Quiz", do: "The quiz is at the start of class. You can use your Notes Sheet and nothing else. Then we start Part 2.", out: ["Notes Sheet only"], use: [] }
    ],
    vocab: [["Chemical reaction", "Substances rearrange their atoms and form one or more new substances."], ["Precipitate", "A solid that forms when two liquids are mixed."],
      ["Physical change", "A change in form or appearance. No new substance forms."], ["Chemical change", "Atoms rearrange and a new substance forms."],
      ["Reactant", "A substance you start with."], ["Product", "A substance you end with."]],
    verse: "Romans 1:20: God’s invisible qualities have been clearly seen, being understood from what has been made." },
  { title: "Where Do the Atoms Go?", question: "If something new was made, what happened to the old stuff?", standards: ["MS-PS1-5", "MS-PS1-3"], length: "7 classes, then a quiz",
    slides: "1CkaQW6DA_KbZcvA-OPY2-NJ-0n4k7mfN8ZPFsCipjuA", packet: "1CRF-ujbzdTJaEejIZ7yc8Xq-2FhndxlkKS-ZC4hERNE",
    targets: ["Explain why mass stays the same in a chemical reaction.", "Count the atoms in an equation and tell if it’s balanced.", "Explain how a synthetic material comes from natural resources."],
    days: [
      { title: "Where Did It Go?", kind: "Quiz 1 + demo + notes", do: "Take Quiz 1. Then watch a scale while baking soda goes into an open cup of vinegar, and start Notes 1.", out: ["Where Did It Go? (2-2)", "Notes Sheet (2-3)"], slide: 2, use: ["slides"] },
      { title: "Weigh It Before and After", kind: "Lab", do: "Weigh two reactions before and after. Find out what happens when nothing can escape.", out: ["Directions (2-11)", "Lab Sheet (2-13)", "Goggles"], slide: 8, use: ["slides"] },
      { title: "What the Numbers Mean", kind: "Writing + notes", do: "Explain your lab with your own numbers. Then take Notes 2 and count the atoms in a formula.", out: ["Lab Sheet (2-14)", "Notes Sheet (2-3)", "Count the Atoms (2-5)"], slide: 12, use: ["slides"] },
      { title: "Build It", kind: "Models", do: "Build the reactants with atom models. Then use the same pieces to build the products.", out: ["Build It (2-6)", "A set of atoms"], slide: 18, use: ["slides"] },
      { title: "Is It Balanced?", kind: "Notes + practice", do: "Take Notes 3. Then check each equation by counting the atoms on both sides.", out: ["Notes Sheet (2-4)", "Is It Balanced? (2-9)"], slide: 23, use: ["slides"] },
      { title: "From Tree Bark to Tablet", kind: "Reading", do: "Read how a natural material became aspirin. Find where its atoms came from.", out: ["Reading (2-7)", "Reading Questions (2-8)"], slide: 30, use: ["slides"] },
      { title: "Fix-It Day", kind: "Catch up", do: "Check what you know, get help and finish anything you’re missing.", out: ["Fix-It Day (2-10)", "Notes Sheet", "Lab Sheet"], slide: 34, use: ["slides"] },
      { title: "Quiz 2", kind: "Quiz", do: "The quiz is at the start of class. You can use your Notes Sheet and nothing else. Then we start Part 3.", out: ["Notes Sheet only"], use: [] }
    ],
    vocab: [["Conservation of mass", "The mass of the reactants equals the mass of the products."], ["Coefficient", "The big number in front. It tells how many molecules."], ["Subscript", "The small number after an atom. It tells how many of that atom are in one molecule."], ["Balanced equation", "Each kind of atom has the same number on both sides."], ["Natural resource", "Something people use that comes from nature."], ["Synthetic", "Made by people with chemical reactions."]],
    verse: "Colossians 1:17: He is before all things, and in him all things hold together." },
  { title: "What Does Heat Do to Particles?", question: "What are the particles doing when something warms up or melts?", standards: ["MS-PS1-4"], length: "7 classes, then a quiz",
    slides: "1H_cKxKeRXc4i6-SppqMqddqplm_qiIb-Fj2q73nn_lk", packet: "1e-b2kuIQHrIVpMpno62GtUciVHeED1OW5PImnylcEgc",
    targets: ["Tell the difference between heat, temperature and thermal energy.", "Draw the particles in a solid, a liquid and a gas.", "Use a graph and a particle model to explain what happens when ice melts."],
    days: [
      { title: "Hot Water, Cold Water", kind: "Quiz 2 + demo + notes", do: "Take Quiz 2. Then watch food coloring in hot and cold water, and start Notes 1.", out: ["Hot Water, Cold Water (3-2)", "Notes Sheet (3-3)"], slide: 2, use: ["slides"] },
      { title: "Which Way Does Heat Flow?", kind: "Practice", do: "Use particles to explain things you’ve felt, like an ice pack on a sore ankle.", out: ["Which Way Does Heat Flow? (3-5)", "Notes Sheet (3-3)"], slide: 8, use: ["slides"] },
      { title: "Solids, Liquids and Gases", kind: "Notes + practice", do: "Take Notes 2. Then name each change of state and draw the particles.", out: ["Notes Sheet (3-3)", "Changing State (3-6)"], slide: 12, use: ["slides"] },
      { title: "Warming Up Ice", kind: "Lab", do: "Take the temperature of melting ice every minute and write your data on Lab Sheet 1.", out: ["Directions (3-7)", "Lab Sheet 1 (3-9)"], slide: 17, use: ["slides"] },
      { title: "Graph It", kind: "Graph + notes", do: "Turn your data into a graph. Then take Notes 3 on heating curves.", out: ["Lab Sheet 1 (3-10)", "Notes Sheet (3-4)"], slide: 21, use: ["slides"] },
      { title: "My Particle Model", kind: "Model", do: "Draw what the particles were doing in your lab, and explain it with your data.", out: ["Lab Sheet 2 (3-11)", "Lab Sheet 1"], slide: 27, use: ["slides"] },
      { title: "Fix-It Day", kind: "Catch up", do: "Check what you know, get help and finish anything you’re missing.", out: ["Fix-It Day (3-8)", "Notes Sheet", "Both Lab Sheets"], slide: 30, use: ["slides"] },
      { title: "Quiz 3", kind: "Quiz", do: "The quiz is at the start of class. You can use your Notes Sheet and nothing else. Then we start Part 4.", out: ["Notes Sheet only"], use: [] }
    ],
    vocab: [["Thermal energy", "The total kinetic energy of all the particles."], ["Temperature", "The average kinetic energy of the particles."], ["Heat", "Thermal energy moving from something warmer to something cooler."], ["Thermal equilibrium", "When two things are the same temperature and heat stops flowing."], ["Melting", "Solid to liquid. Energy is added."], ["Freezing", "Liquid to solid. Energy is removed."], ["Vaporization", "Liquid to gas. Energy is added."], ["Condensation", "Gas to liquid. Energy is removed."]],
    verse: "Galatians 6:9: Let us not become weary in doing good, for at the proper time we will reap a harvest if we do not give up." },
  { title: "Can We Build a Pack That Heats or Cools?", question: "How can we use a reaction to solve a problem?", standards: ["MS-PS1-6", "MS-ETS1-1", "MS-ETS1-2", "MS-ETS1-3", "MS-ETS1-4"], length: "10 classes, with the unit test",
    slides: "1FfIwAkWDd0kPc07gnglH9I_4I2rw-gboKNmlTOfswZg", packet: "1LcH7CUGjFKwO11lqFryS2j0PTN5y2OiEa1dKpVOl2Bc",
    targets: ["Tell if a process gives off energy or takes it in.", "Use test data to choose a design and make it better.", "Explain what I changed and why it worked or didn’t."],
    days: [
      { title: "The Job", kind: "Quiz 3 + project", do: "Take Quiz 3. Then find out what a sports team needs, and choose a hot pack or a cold pack.", out: ["Project Sheet 1 (4-11)"], slide: 2, use: ["slides"] },
      { title: "Exothermic and Endothermic", kind: "Notes + practice", do: "Take notes on changes that give off energy and changes that take it in. Then sort some examples.", out: ["Notes Sheet (4-3)", "Exo or Endo? (4-2)"], slide: 6, use: ["slides"] },
      { title: "Three Packs, Three Ideas", kind: "Reading", do: "Read how real hot and cold packs work. Look for ideas your team could use.", out: ["Reading (4-5)", "Reading Questions (4-6)"], slide: 13, use: ["slides"] },
      { title: "Small Tests", kind: "Lab", do: "Test three mixtures. Find out which ones get hot and which ones get cold.", out: ["Directions (4-7)", "Project Sheet 1 (4-12)", "Goggles"], slide: 17, use: ["slides"] },
      { title: "Compare and Plan", kind: "Project", do: "Come up with two ideas, score them, and plan the one you’ll build.", out: ["Project Sheet 2 (4-13)"], slide: 21, use: ["slides"] },
      { title: "Build and Test", kind: "Project", do: "Build your pack and take its temperature for 5 minutes.", out: ["Directions (4-8)", "Project Sheet 2 (4-14)", "Goggles"], slide: 24, use: ["slides"] },
      { title: "Change One Thing", kind: "Project", do: "Change one thing, test again, and compare your numbers.", out: ["Directions (4-8)", "Project Sheet 3 (4-15)", "Goggles"], slide: 27, use: ["slides"] },
      { title: "Share It", kind: "Project", do: "Share your results with another group. Then finish your Project Sheets.", out: ["Project Sheet 3 (4-16)"], slide: 30, use: ["slides"] },
      { title: "Unit Review", kind: "Review", do: "Try the review without notes. Then find out what you need to study.", out: ["Unit Review (4-9)", "Your packets from Parts 1 to 4"], slide: 33, use: ["slides"] },
      { title: "Unit 3 Test", kind: "Test", do: "The test covers all four parts. You can’t use notes.", out: ["A pencil"], use: [] }
    ],
    vocab: [["Exothermic", "Gives off energy. The surroundings get warmer."], ["Endothermic", "Takes in energy. The surroundings get cooler."], ["Criteria", "What a design has to do."], ["Constraints", "The limits on a design."]],
    verse: "Colossians 1:16–17: All things have been created through him and for him." }
];
