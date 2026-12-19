export const ERAS = [
  {
    id: "classic",
    code: "MM",
    title: "Classic Series",
    years: "1987 – Present",
    shortDesc: "The original 8-bit platformer that introduced Robot Masters and copy abilities.",
    summary:
      "Created by Capcom in 1987, the Classic series follows Rock, a household robot built by Dr. Light who becomes Mega Man to oppose Dr. Wily's stolen, reprogrammed, and weapon-equipped Robot Masters. Across console and handheld eras, the series established Mega Man's stage-select structure, armor upgrades, special weapons, and hopeful science-fiction identity.",
    highlights: [
      "Mega Man (1987) introduced non-linear stage select and boss weapon copying.",
      "Mega Man 2 (1988) cemented the 8 Robot Master formula and became a franchise classic.",
      "Mega Man 3–6 added sliding, the Charge Shot, and Rush transformations.",
      "Mega Man 9–11 revived the series with retro 8-bit entries and the modern Double Gear system."
    ],
    games: [
      { title: "Mega Man", year: "1987", summary: "The NES debut established Mega Man's non-linear stage select, precise platforming, and signature weapon-copy system. Mega Man battles Dr. Wily's six Robot Masters, retakes their abilities, and exposes the scientist's latest attempt to dominate the world." },
      { title: "Mega Man 2", year: "1988", summary: "The breakout sequel refined controls and level design while expanding the roster to eight Robot Masters. Its memorable soundtrack, Rush companion, E-Tanks, and demanding fortress stages turned the formula into a 8-bit genre landmark." },
      { title: "Mega Man 3", year: "1990", summary: "Sliding and Rush transformations gave Mega Man greater mobility and versatility. Proto Man's mysterious appearances and the possible Gamma uprising added ambiguity to the conflict between Mega Man and Dr. Wily." },
      { title: "Mega Man 4", year: "1991", summary: "The new Charge Shot turned combat into a tactical mix of rapid fire and powered blasts. A supposed threat from Dr. Cossack sends Mega Man across the globe before a familiar betrayal reveals Dr. Wily's role." },
      { title: "Mega Man 5", year: "1992", summary: "Mega Man pursues a Proto Man impersonator while recruiting Beat and experimenting with the Super Arrow. The installment deepens its familiar rescue mission structure with expanded exploration and larger vehicle-based stages." },
      { title: "Mega Man 6", year: "1993", summary: "The final NES numbered entry introduces the Rush Jet and Power adapters for alternate movement and combat. Mega Man battles competitors in a robot tournament before uncovering Dr. Wily's control of the contest." },
      { title: "Mega Man 7", year: "1995", summary: "The SNES debut delivers larger sprites, animated-style cutscenes, and a support shop for permanent upgrades. Mega Man and Bass pursue the robots released after Dr. Wily's latest jailbreak." },
      { title: "Mega Man 8", year: "1996", summary: "On PlayStation and Saturn, hand-drawn cutscenes and CD-quality audio emphasize a mystery involving mysterious Evil Energy. Mega Man travels worldwide while Duo arrives to destroy the corrupting alien substance." },
      { title: "Mega Man & Bass", year: "1998", summary: "Two distinct heroes take separate routes through a Robot Master crisis: Mega Man combines mobility and Rush support, while Bass relies on rapid-fire shots and dashing. King, the mysterious Robot Master leader, is the central opposing force." },
      { title: "Mega Man 9", year: "2008", summary: "A deliberate NES-style revival restores 8-bit visuals, tight weapon resources, and brutal challenge rooms. Dr. Light is blamed for a Robot Master revolt, prompting Mega Man to investigate and clear his creator's name." },
      { title: "Mega Man 10", year: "2010", summary: "A Roboenza virus drives robots into worldwide rampages, leading Mega Man and Proto Man to oppose the outbreak. Bass becomes playable through DLC, with weapon selection and specialized abilities reshaping each route." },
      { title: "Mega Man 11", year: "2018", summary: "Modern 2D animation and a gear-based power system modernize the Classic formula. Speed Gear and Power Gear enable temporary slow motion or stronger attacks, while Dr. Wily weaponizes a prototype of the same technology." }
    ],
    robotMasters: [
      "Cut Man",
      "Guts Man",
      "Ice Man",
      "Bomb Man",
      "Fire Man",
      "Elec Man",
      "Metal Man",
      "Wood Man",
      "Crash Man",
      "Heat Man",
      "Quick Man",
      "Flash Man"
    ],
    protagonist: "HERO: MEGA MAN (ROCK)",
    system: "ORIGIN: NES"
  },
  {
    id: "x",
    code: "MMX",
    title: "Mega Man X",
    years: "1993 – 2004",
    shortDesc: "A darker 16-bit leap featuring wall-jumping, dashes, and armor upgrades.",
    summary:
      "Set roughly a century after the Classic era, Dr. Light's final creation X joins the Maverick Hunters alongside Zero to defend humans and Reploids from the Maverick uprisings engineered by Sigma and his evolving network of commanders.",
    highlights: [
      "Mega Man X (1993) debuted on SNES with dashing, wall-kicking, and hidden Light Capsules.",
      "Zero became a playable hero with close-range Z-Saber combat in X3 and X4.",
      "Dynamic stage changes occurred depending on which Mavericks were defeated first.",
      "Expanded the series' narrative depth across 8 mainline installments."
    ],
    games: [
      { title: "Mega Man X", year: "1993", summary: "X and Zero defeated Sigma's Maverick army in the SNES origin of the 16-bit series." },
      { title: "Mega Man X2", year: "1994", summary: "Expanded X's arsenal and introduced the mysterious X-Hunters." },
      { title: "Mega Man X3", year: "1995", summary: "Added drivable ride armor and limited playable control of Zero." },
      { title: "Mega Man X4", year: "1997", summary: "Gave X and Zero separate campaigns and fully integrated cutscene storytelling." },
      { title: "Mega Man X5", year: "2000", summary: "Pit the Hunters against the Eurasia space colony threat and Zero's uncertain fate." },
      { title: "Mega Man X6", year: "2001", summary: "Continued after Zero's apparent fall, following X through the Nightmare outbreak." },
      { title: "Mega Man X7", year: "2003", summary: "Added a 3D side of the action and made Axl a new playable Maverick Hunter." },
      { title: "Mega Man X8", year: "2004", summary: "Delivered a team-based 2.5D finale with X, Zero, and Axl facing the Jakob Project." }
    ],
    mavericks: [
      "Chill Penguin",
      "Storm Eagle",
      "Flame Mammoth",
      "Spark Mandrill",
      "Armored Armadillo",
      "Launch Octopus",
      "Boomer Kuwanger",
      "Sting Chameleon"
    ],
    protagonist: "HERO: X & ZERO",
    system: "ORIGIN: SNES"
  },
  {
    id: "legends",
    code: "MML",
    title: "Mega Man Legends",
    years: "1997 – 2000",
    shortDesc: "A 3D action-adventure set on a flooded world of ancient ruins.",
    summary:
      "Taking place thousands of years in the future, Mega Man Volnutt is a Digger exploring subterranean ruins for Refractors while clashing with the air-pirate Bonne family.",
    highlights: [
      "Brought Mega Man into full 3D exploration and town-based adventure.",
      "Introduced fan-favorite villains Tron Bonne and the Servbots.",
      "Earned a dedicated cult following for its expressive art style and dungeon design."
    ],
    games: [
      { title: "Mega Man Legends", year: "1997", summary: "Sent Volnutt to Kattelox Island to explore ruins, collect Refractors, and stop the Bonne family." },
      { title: "The Misadventures of Tron Bonne", year: "1999", summary: "A prequel starring Tron Bonne, mixing Servbot missions, robberies, and mech construction." },
      { title: "Mega Man Legends 2", year: "2000", summary: "Expanded the search for the Mother Lode and followed Volnutt to forbidden ruins across the world." }
    ],
    protagonist: "HERO: MEGA MAN VOLNUTT",
    system: "ORIGIN: PS1"
  },
  {
    id: "bn",
    code: "MMBN",
    title: "Battle Network",
    years: "2001 – 2006",
    shortDesc: "An alternate timeline built around grid-based tactical RPG combat.",
    summary:
      "In a world where network technology eclipsed robotics, Lan Hikari and his NetNavi MegaMan.EXE dive into the cyber-world to stop cyber-terrorism using Battle Chips.",
    highlights: [
      "Combined real-time action with deck-building strategy on a 6x3 battle grid.",
      "Spawned 6 mainline games, competitive link battles, and a popular anime series.",
      "Reimagined classic Robot Masters as digital NetNavis."
    ],
    games: [
      { title: "Mega Man Battle Network", year: "2001", summary: "Introduced Lan, MegaMan.EXE, Battle Chips, and the Netopian cyber-terrorism conflict." },
      { title: "Mega Man Battle Network 2", year: "2001", summary: "Added Style Changes, stronger viruses, and the Gospel threat." },
      { title: "Mega Man Battle Network 3", year: "2002", summary: "Split into Blue and White editions and concluded the WWW conflict with Alpha." },
      { title: "Mega Man Battle Network 4", year: "2003", summary: "Introduced tournament-story branches, Soul Unisons, and Dark Chips." },
      { title: "Mega Man Battle Network 5", year: "2004", summary: "Featured team-based Liberation Missions and the Nebula invasion." },
      { title: "Mega Man Battle Network 6", year: "2006", summary: "Added Cross systems and moved Lan and MegaMan into Cyber City." }
    ],
    protagonist: "HERO: LAN & MEGAMAN.EXE",
    system: "ORIGIN: GBA"
  },
  {
    id: "zero",
    code: "MMZ",
    title: "Mega Man Zero",
    years: "2002 – 2005",
    shortDesc: "High-speed, punishing handheld action starring Zero in a dystopian future.",
    summary:
      "Awakened a century after the X series, Zero leads the Resistance against Neo Arcadia using customizable weapons, Cyber-Elves, and a strict mission ranking system.",
    highlights: [
      "Praised for razor-sharp 2D controls, challenging bosses, and a cohesive four-game arc.",
      "Introduced the Cyber-Elf upgrade system and elemental weapon chips.",
      "Followed directly by Mega Man ZX and ZX Advent on the Nintendo DS."
    ],
    games: [
      { title: "Mega Man Zero", year: "2002", summary: "Awakened Zero in a resistance war against Neo Arcadia." },
      { title: "Mega Man Zero 2", year: "2003", summary: "Followed Zero into the second Resistance campaign and a pursuit of Elpizo." },
      { title: "Mega Man Zero 3", year: "2004", summary: "Introduced Omega and Dr. Weil while exposing Neo Arcadia's darkest secrets." },
      { title: "Mega Man Zero 4", year: "2005", summary: "Concluded the arc in a struggle for safety and survival against Dr. Weil's Ragnarok project." }
    ],
    protagonist: "HERO: ZERO",
    system: "ORIGIN: GBA"
  },
  {
    id: "sf",
    code: "MMSF",
    title: "Star Force",
    years: "2006 – 2008",
    shortDesc: "The spiritual successor to Battle Network set among electromagnetic waves.",
    summary:
      "Two centuries after Battle Network, Geo Stelar merges with an alien FM-ian named Omega-Xis to become Mega Man and protect Earth from Wave World threats.",
    highlights: [
      "Shifted Battle Network's side-view grid to a dynamic behind-the-back 3D perspective.",
      "Focused on themes of friendship and overcoming isolation through the BrotherBand system.",
      "Ran across three mainline entries on the Nintendo DS."
    ],
    games: [
      { title: "Mega Man Star Force", year: "2006", summary: "Geo Stelar formed a Wave Change with Omega-Xis to repel the FM-ians." },
      { title: "Mega Man Star Force 2", year: "2007", summary: "Introduced tribe transformations and a new conflict involving ancient Murian powers." },
      { title: "Mega Man Star Force 3", year: "2008", summary: "Added Noise Changes and explored the threat of Meteor G and Dealer." }
    ],
    protagonist: "HERO: GEO STELAR",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "zx",
    code: "MMZX",
    title: "Mega Man ZX",
    years: "2006 – 2007",
    shortDesc: "A post-heroic GBA/DS action series built around transforming Mega Men.",
    summary:
      "Set centuries after the Zero series, ZX follows Vent and Aile, couriers who inherit the power of the Biometals and become partners to the legendary heroes Model X and Model Z.",
    highlights: [
      "Mega Man ZX (2006) introduced the ability to transform through living Biometal data.",
      "Vent and Aile offered a dual-protagonist structure with branching routes.",
      "The interconnected maps and upgradable forms evolved the exploration of the Zero formula.",
      "ZX established a bridge between the Zero timeline and its direct sequel.",
      "The series expanded the conflict between humans, Reploids, and the mysterious Mavericks."
    ],
    games: [
      { title: "Mega Man ZX", year: "2006", summary: "Vent or Aile inherited Model X and Model Z to stop Serpent and recover the stolen Biometals." }
    ],
    protagonist: "HERO: VENT & AILE",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "zx-advent",
    code: "MMZA",
    title: "Mega Man ZX Advent",
    years: "2007",
    shortDesc: "A darker ZX sequel centered on Hunters, rival Mega Men, and choices.",
    summary:
      "ZX Advent follows Grey or Ashe as a young Hunter awakened to the power of Model A, a Biometal that can copy and transform into defeated Mega Men.",
    highlights: [
      "Grey and Ashe became the two selectable protagonists.",
      "Model A introduced an experimental ability to mimic other Mega Men.",
      "Rival Pseudoroids transformed the boss structure and later became playable forms.",
      "Prometheus and Pandora deepened the mystery surrounding Serpent and the Game of Destiny.",
      "The game concluded the ZX story arc with multiple possible outcomes."
    ],
    games: [
      { title: "Mega Man ZX Advent", year: "2007", summary: "Grey or Ashe awakened as a Hunter with Model A, gaining the ability to transform into defeated Pseudoroids." }
    ],
    protagonist: "HERO: GREY & ASHE",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "world",
    code: "MMW",
    title: "Mega Man World",
    years: "1991 – 1995",
    shortDesc: "Compact Game Boy adventures that adapted Classic Series action for handhelds.",
    summary:
      "The Mega Man World series brought original portable campaigns to Nintendo's handheld, combining remixed Robot Masters with bosses and scenarios unique to the Game Boy.",
    highlights: [
      "Mega Man: Dr. Wily's Revenge (1991) was the first portable Mega Man adventure.",
      "Four main World titles reworked NES stages and introduced portable-only boss selections.",
      "Mega Man IV and V experimented with Mega Man's Black Hole Bomb and the Mega Maniax.",
      "The games provided an early example of a console platformer adapted specifically for handheld play."
    ],
    games: [
      { title: "Mega Man: Dr. Wily's Revenge", year: "1991", summary: "Combined stages from earlier Classic games with new battles against Dr. Wily." },
      { title: "Mega Man II", year: "1991", summary: "Built an original Game Boy campaign around eight handheld-exclusive Robot Masters." },
      { title: "Mega Man III", year: "1992", summary: "Mixed original content with familiar bosses and introduced Rush abilities to portable play." },
      { title: "Mega Man IV", year: "1993", summary: "Added the Charge Shot and a new set of bosses to the Game Boy series." },
      { title: "Mega Man V", year: "1994", summary: "Sent Mega Man against alien Stardroids and introduced Mega Arms instead of conventional Robot Master weapons." }
    ],
    protagonist: "HERO: MEGA MAN (ROCK)",
    system: "ORIGIN: GAME BOY"
  }
];
export const QUIZ = [
  {
    q: "What year did the original Mega Man release on the NES?",
    options: ["1985", "1987", "1989", "1991"],
    answer: 1,
    note: "Mega Man debuted in December 1987."
  },
  {
    q: "What is Mega Man's original civilian name in the Classic series?",
    options: ["Roll", "Bass", "Rock", "Proto"],
    answer: 2,
    note: "Dr. Light created Rock and his sister Roll."
  },
  {
    q: "Which console launched Mega Man X in 1993?",
    options: ["NES", "Sega Genesis", "SNES", "PlayStation"],
    answer: 2,
    note: "Mega Man X leaped onto the Super Nintendo (SNES)."
  },
  {
    q: "Which Mega Man series uses a 6x3 real-time tactical grid and Battle Chips?",
    options: ["Legends", "Battle Network", "Zero", "Classic"],
    answer: 1,
    note: "Battle Network blended action and deck-building RPG combat."
  },
  {
    q: "What is the name of the air-pirate family introduced in Mega Man Legends?",
    options: ["The Wily Crew", "The Sigma Unit", "The Bonne Family", "The Maverick Hunters"],
    answer: 2,
    note: "Tron Bonne, Teisel, Bon, and the Servbots lead the Bonne family."
  },
  {
    q: "What is Zero's signature close-range weapon?",
    options: ["Mega Buster", "Z-Saber", "Rush Coil", "Battle Chip"],
    answer: 1,
    note: "Zero's Z-Saber became his defining weapon in the X and Zero series."
  },
  {
    q: "Who is Mega Man Volnutt's recurring air-pirate rival?",
    options: ["Tron Bonne", "Alia", "Ciel", "Harpuia"],
    answer: 0,
    note: "Tron Bonne leads the pirate family in their pursuit of Refractors."
  },
  {
    q: "What is Lan Hikari's NetNavi called?",
    options: ["Zero.EXE", "MegaMan.EXE", "Geo.EXE", "Star.EXE"],
    answer: 1,
    note: "Lan and MegaMan.EXE are the central duo of Battle Network."
  },
  {
    q: "Which movement ability debuted in the first Mega Man X game?",
    options: ["Swimming", "Flying", "Wall-kicking and dashing", "Teleportation"],
    answer: 2,
    note: "Dashing and wall-kicking gave X greater mobility than the Classic series."
  },
  {
    q: "Who is the primary antagonist of the Classic Mega Man series?",
    options: ["Sigma", "Dr. Wily", "Dr. Weil", "Serpent"],
    answer: 1,
    note: "Dr. Wily is the recurring mad scientist behind many Classic-series conflicts."
  },
  {
    q: "What are the digital cards used in Battle Network battles called?",
    options: ["Power Cells", "Battle Chips", "Cyber-Elves", "Refractors"],
    answer: 1,
    note: "Lan uses Battle Chips to customize MegaMan.EXE's attacks."
  },
  {
    q: "What alien merges with Geo Stelar to become Mega Man in Star Force?",
    options: ["MegaMan.EXE", "Omega-Xis", "Model A", "X"],
    answer: 1,
    note: "Geo Stelar combines with Omega-Xis to access the Wave World."
  },
  {
    q: "Which game introduced Mega Man X's armor upgrade capsules?",
    options: ["Mega Man X", "Mega Man X2", "Mega Man X4", "Mega Man X8"],
    answer: 0,
    note: "Dr. Light's hidden capsules gave X permanent armor enhancements."
  },
  {
    q: "What are the names of the two selectable ZX heroes?",
    options: ["X and Zero", "Lan and Geo", "Vent and Aile", "Grey and Ashe"],
    answer: 2,
    note: "Vent and Aile are the protagonists of the first Mega Man ZX."
  },
  {
    q: "Which weapon system is associated with Mega Man 11?",
    options: ["Double Gear", "Rush Adapt", "Cyber-Elf", "Black Hole Bomb"],
    answer: 0,
    note: "Mega Man 11 introduced Speed Gear and Power Gear as the Double Gear system."
  },
  {
    q: "What type of beings does Mega Man X defend humanity from in the Maverick Wars?",
    options: ["Biometals", "Reploids", "NetNavis", "Carbons"],
    answer: 1,
    note: "Reploids are advanced robots that can become Mavericks."
  }
];