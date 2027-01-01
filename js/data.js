export const MMKB_BASE_URL = "https://megaman.fandom.com/wiki/";

// Fan game page for a fan-only character, or undefined for official names
function getFanGameUrl(name) {
  const namesIn = (era, title) => [
    title,
    ...(era.bossesByGame[title] ?? []),
    ...(era.villainsByGame[title]?.main ?? []),
    ...(era.villainsByGame[title]?.side ?? [])
  ];
  const official = ERAS.filter((era) => era.id !== "fan-games")
    .some((era) => era.games.some((game) => namesIn(era, game.title).includes(name)));
  if (official) return undefined;

  const fanEra = ERAS.find((era) => era.id === "fan-games");
  const game = fanEra.games.find((g) => namesIn(fanEra, g.title).includes(name));
  if (!game) return undefined;
  // Robot Masters have their own pages, named like "Crypt Man (Rock Force)"
  if (name !== game.title && fanEra.bossesByGame[game.title].includes(name)) {
    // Nail Man's page has no game name in its address
    if (name === "Nail Man") return getMmfanonUrl(name);
    return getMmfanonUrl(`${name} (${game.title.replace("Mega Man ", "")})`);
  }
  // The game itself, and villains that are not Robot Masters, use the game page
  return game.referenceUrl;
}

export function getMmkbUrl(title) {
  const fanUrl = getFanGameUrl(title);
  if (fanUrl) return fanUrl;

  const pageTitle = title.replace(/ /g, "_");
  return `${MMKB_BASE_URL}${encodeURIComponent(pageTitle).replace(/%3A/g, ":").replace(/%2F/g, "/")}`;
}

export const MMFANON_BASE_URL = "https://megamanfanon.fandom.com/wiki/";
export const ROCK_FORCE_URL = "https://megamanfanon.fandom.com/wiki/Mega_Man_Rock_Force";
export const UNLIMITED_URL = "https://megamanfanon.fandom.com/wiki/Mega_Man_Unlimited";

export function getMmfanonUrl(title) {
  const pageTitle = title.replace(/ /g, "_");
  return `${MMFANON_BASE_URL}${encodeURIComponent(pageTitle).replace(/%3A/g, ":").replace(/%2F/g, "/")}`;
}

export function isNonCanon(era, game = null) {
  return era?.id === "fan-games" || game?.canon === false;
}

export function getBossWikiUrl(era, bossName, game = null) {
  return getMmkbUrl(bossName);
}

export const ERAS = [
  {
    id: "classic",
    code: "MM",
    title: "Classic Series",
    bossLabel: "ROBOT MASTERS",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_(series)",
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
      { title: "Mega Man 2", year: "1988", summary: "The breakout sequel refined controls and level design while expanding the roster to eight Robot Masters. Its memorable soundtrack, Rush companion, E-Tanks, and demanding fortress stages turned the formula into an 8-bit genre landmark." },
      { title: "Mega Man 3", year: "1990", summary: "Sliding and Rush transformations gave Mega Man greater mobility and versatility. Proto Man's mysterious appearances and the possible Gamma uprising added ambiguity to the conflict between Mega Man and Dr. Wily." },
      { title: "Mega Man 4", year: "1991", summary: "The new Charge Shot turned combat into a tactical mix of rapid fire and powered blasts. A supposed threat from Dr. Cossack sends Mega Man across the globe before a familiar betrayal reveals Dr. Wily's role." },
      { title: "Mega Man 5", year: "1992", summary: "Mega Man pursues a Proto Man impersonator while recruiting Beat and experimenting with the Super Arrow. The installment deepens its familiar rescue mission structure with expanded exploration and larger vehicle-based stages." },
      { title: "Mega Man 6", year: "1993", summary: "The final NES numbered entry introduces the Rush Jet and Power adapters for alternate movement and combat. Mega Man battles competitors in a robot tournament before uncovering Dr. Wily's control of the contest." },
      { title: "Mega Man: The Wily Wars", year: "1994 (Japan), 1995 (Europe)", summary: "This Mega Drive/Genesis collection remakes Mega Man 1–3 and adds Wily Tower, a new challenge unlocked after completing all three games. Wily Tower features three original Robot Masters and lets players build a custom weapon loadout from the trilogy." },
      { title: "Super Adventure Rockman", year: "1995", summary: "This Japan-exclusive interactive movie adventure follows Mega Man and Roll as they investigate ancient ruins and confront Ra Moon, an ancient computer awakened by Dr. Wily." },
      { title: "Mega Man 7", year: "1995", summary: "The SNES debut delivers larger sprites, animated-style cutscenes, and a support shop for permanent upgrades. Mega Man and Bass pursue the robots released after Dr. Wily's latest jailbreak." },
      { title: "Mega Man 8", year: "1996", summary: "On PlayStation and Saturn, hand-drawn cutscenes and CD-quality audio emphasize a mystery involving mysterious Evil Energy. Mega Man travels worldwide while Duo arrives to destroy the corrupting alien substance." },
      { title: "Mega Man & Bass", year: "1998 (Japan), 2003 (North America)", summary: "Two distinct heroes take separate routes through a Robot Master crisis: Mega Man combines mobility and Rush support, while Bass relies on rapid-fire shots and dashing. King, the mysterious Robot Master leader, is the central opposing force." },
      { title: "Mega Man Powered Up", year: "2006", summary: "This PSP remake reimagines the original Mega Man with a rebuilt engine, redesigned stages, new Oil Man and Time Man fights, and large 3D-style character art. It also adds the ability to create stages and play as enemies previously limited to supporting roles." },
      { title: "Mega Man 9", year: "2008", summary: "A deliberate NES-style revival restores 8-bit visuals, tight weapon resources, and brutal challenge rooms. Dr. Light is blamed for a Robot Master revolt, prompting Mega Man to investigate and clear his creator's name." },
      { title: "Mega Man & Bass: Challenger from the Future", year: "2009", summary: "A Japan-exclusive mobile action game that brings Mega Man and Bass into a new conflict involving enemies and events from the future. It expands the original duo's rivalry while presenting portable stages built for short, fast runs." },
      { title: "Mega Man 10", year: "2010", summary: "A Roboenza virus drives robots into worldwide rampages, leading Mega Man and Proto Man to oppose the outbreak. Bass becomes playable through DLC, with weapon selection and specialized abilities reshaping each route." },
      { title: "Mega Man 11", year: "2018", summary: "Modern 2D animation and a gear-based power system modernize the Classic formula. Speed Gear and Power Gear enable temporary slow motion or stronger attacks, while Dr. Wily weaponizes a prototype of the same technology." }
    ],
    bossesByGame: {
      "Mega Man": ["Cut Man", "Guts Man", "Ice Man", "Bomb Man", "Fire Man", "Elec Man"],
      "Mega Man 2": ["Metal Man", "Air Man", "Bubble Man", "Quick Man", "Crash Man", "Flash Man", "Heat Man", "Wood Man"],
      "Mega Man 3": ["Needle Man", "Magnet Man", "Gemini Man", "Hard Man", "Top Man", "Snake Man", "Spark Man", "Shadow Man"],
      "Mega Man 4": ["Bright Man", "Toad Man", "Drill Man", "Pharaoh Man", "Ring Man", "Dust Man", "Dive Man", "Skull Man"],
      "Mega Man 5": ["Gravity Man", "Wave Man", "Stone Man", "Gyro Man", "Star Man", "Charge Man", "Napalm Man", "Crystal Man"],
      "Mega Man 6": ["Blizzard Man", "Centaur Man", "Flame Man", "Knight Man", "Plant Man", "Tomahawk Man", "Wind Man", "Yamato Man"],
      "Mega Man: The Wily Wars": ["Buster Rod G", "Mega Water S", "Hyper Storm H"],
      "Mega Man 7": ["Freeze Man", "Junk Man", "Burst Man", "Cloud Man", "Spring Man", "Slash Man", "Shade Man", "Turbo Man"],
      "Mega Man 8": ["Tengu Man", "Astro Man", "Sword Man", "Search Man", "Frost Man", "Clown Man", "Grenade Man", "Aqua Man"],
      "Mega Man & Bass": ["Dynamo Man", "Cold Man", "Ground Man", "Pirate Man", "Burner Man", "Magic Man", "Tengu Man", "Astro Man"],
      "Mega Man Powered Up": ["Cut Man", "Guts Man", "Ice Man", "Bomb Man", "Fire Man", "Elec Man", "Oil Man", "Time Man"],
      "Mega Man 9": ["Concrete Man", "Tornado Man", "Splash Woman", "Plug Man", "Jewel Man", "Hornet Man", "Magma Man", "Galaxy Man"],
      "Mega Man & Bass: Challenger from the Future": ["Dangan Man", "Konro Man", "Aircon Man", "Komuso Man", "Clock Men", "Compass Man"],
      "Mega Man 10": ["Blade Man", "Pump Man", "Commando Man", "Chill Man", "Sheep Man", "Strike Man", "Nitro Man", "Solar Man"],
      "Mega Man 11": ["Block Man", "Fuse Man", "Blast Man", "Acid Man", "Tundra Man", "Torch Man", "Impact Man", "Bounce Man"]
    },
    villainsByGame: {
      "Mega Man": { main: ["Dr. Wily"], side: ["Copy Robot", "Yellow Devil", "Wily Machine 1"] },
      "Mega Man 2": { main: ["Dr. Wily"], side: ["Mecha Dragon", "Picopico-kun", "Guts Tank", "Boobeam Trap", "Wily Machine 2", "Wily Capsule"] },
      "Mega Man 3": { main: ["Dr. Wily"], side: ["Proto Man", "Break Man", "Doc Robots", "Yellow Devil Mk-II", "Holograph Mega Man", "Wily Machine 3", "Wily Capsule"] },
      "Mega Man 4": { main: ["Dr. Wily"], side: ["Dr. Cossack", "Cossack Catcher", "Wily Machine 4", "Wily Capsule"] },
      "Mega Man 5": { main: ["Dr. Wily"], side: ["Proto Man Impostor", "Dark Man", "Wily Machine 5", "Wily Capsule"] },
      "Mega Man 6": { main: ["Mr. X (Dr. Wily)"], side: ["Metonger Z", "Rounder II", "Power Piston", "Wily Machine 6", "Wily Capsule"] },
      "Mega Man: The Wily Wars": { main: ["Dr. Wily"], side: ["Buster Rod G", "Mega Water S", "Hyper Storm H"] },
      "Super Adventure Rockman": { main: ["Ra Moon"], side: ["Dr. Wily"] },
      "Mega Man 7": { main: ["Dr. Wily"], side: ["Bass", "Treble", "Guts Dozer", "Wily Machine 7", "Wily Capsule"] },
      "Mega Man 8": { main: ["Dr. Wily"], side: ["Bass", "Treble", "Evil Energy", "Green Devil", "Wily Machine 8", "Wily Capsule"] },
      "Mega Man & Bass": { main: ["King"], side: ["Bass", "Treble", "Dr. Wily", "King Tank", "King Plane"] },
      "Mega Man Powered Up": { main: ["Dr. Wily"], side: ["Copy Robot", "Yellow Devil", "Wily Machine 1"] },
      "Mega Man 9": { main: ["Dr. Wily"], side: ["Fake Roll", "Dr. Light (framed)", "Fake Man", "Wily Machine 9", "Wily Capsule"] },
      "Mega Man & Bass: Challenger from the Future": { main: ["Rockman Shadow"], side: ["Bass", "Treble", "Dimensions"] },
      "Mega Man 10": { main: ["Dr. Wily"], side: ["Bass", "Proto Man", "Roboenza", "Wily Machine 10", "Wily Capsule"] },
      "Mega Man 11": { main: ["Dr. Wily"], side: ["Yellow Devil", "Mawverne", "Wily Machine 11"] }
    },
    protagonist: "HERO: MEGA MAN (ROCK)",
    system: "ORIGIN: NES"
  },
  {
    id: "x",
    code: "MMX",
    title: "Mega Man X",
    bossLabel: "MAVERICKS",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_X_(series)",
    years: "1993 – 2005",
    shortDesc: "A darker 16-bit leap featuring wall-jumping, dashes, and armor upgrades.",
    summary:
      "Set about a century after the Classic era, Dr. Light's final creation X awakens in a world shared by humans and highly adaptable Reploids. Alongside Zero and the Maverick Hunters, X struggles with the ethical cost of conflict as Sigma repeatedly turns technological progress against civilization.",
    highlights: [
      "Mega Man X (1993) debuted on SNES with dashing, wall-kicking, and hidden Light Capsules.",
      "Zero became a playable hero with close-range Z-Saber combat in X3 and X4.",
      "Dynamic stage changes occurred depending on which Mavericks were defeated first.",
      "Mega Man Xtreme and Xtreme 2 brought portable X and Zero adventures to Game Boy Color.",
      "Expanded the series' narrative depth across 8 numbered installments, with portable reinterpretations like Maverick Hunter X."
    ],
    games: [
      { title: "Mega Man X", year: "1993", summary: "The SNES origin introduced dashing, wall-kicking, armor capsules, and a darker version of Mega Man's world. X and Zero oppose Sigma's rebellion and reveal the first major consequences of Reploids gaining independent will." },
      { title: "Mega Man X2", year: "1994", summary: "The X-Hunters collect pieces of Zero's remains while Sigma's influence continues to spread. X gains more powerful armor options, and stage-specific action creates a larger set of routes through Sigma's rebuilt army." },
      { title: "Mega Man X3", year: "1995", summary: "Dr. Doppler appears to cure the Maverick virus, but his apparent peace soon becomes a trap. Ride Armor, chip upgrades, and limited control of Zero broaden the combat system around X." },
      { title: "Mega Man X4", year: "1997", summary: "Separate X and Zero campaigns bring major plot choices, dialogue, and character history into full cutscene form. The Repliforce conflict explores whether militarized independence is rebellion or a desperate bid for survival." },
      { title: "Mega Man X5", year: "2000", summary: "The Hunters race to stop Eurasia from crashing into Earth while their friends suffer an increasingly dangerous virus. Zero's alternate fate and X's rescue mission create a pivotal turning point for the series." },
      { title: "Mega Man Xtreme", year: "2000", summary: "This Game Boy Color side story sends X into a computer simulation built from Mavericks and events from Mega Man X and X2. The handheld campaign adapts familiar stages and bosses for portable play." },
      { title: "Mega Man X6", year: "2001", summary: "A world shattered by the Eurasia incident now faces Nightmare Phenomena created by an unstable virus. X pursues the source while confronting a new generation of enemies and uncertain rumors about Zero." },
      { title: "Mega Man Xtreme 2", year: "2001", summary: "X and Zero investigate the theft of Reploids' DNA Souls and battle a new threat led by Berkana and Gareth. Separate character routes draw on Mavericks from Mega Man X3 and X4." },
      { title: "Mega Man X7", year: "2003", summary: "Axl joins X and Zero as a copy-capable Maverick Hunter who can borrow enemy forms. The game combines side-scrolling stages with 3D segments in its investigation of the Red Alert Syndicate." },
      { title: "Mega Man X8", year: "2004", summary: "X, Zero, and Axl form a navigable three-character team against the Jakob Project and Lumine's agenda. Interceptable command systems and character-specific combat provide a 2.5D finale to the conflict on the Moon." },
      { title: "Mega Man X: Command Mission", year: "2004", summary: "This turn-based RPG sends X, Zero, and their allies across Giga City to defeat Epsilon's rebellion and uncover a larger conspiracy. Cross Order Energy powers the party's action-command battles, while multiple characters add distinct roles and weapon styles." },
      { title: "Mega Man: Maverick Hunter X", year: "2005", summary: "This PSP remake retells the original Mega Man X with updated 3D visuals, animated story scenes, and voice acting. Its unlockable Vile Mode adds a separate campaign starring X's armored rival." }
    ],
    bossesByGame: {
      "Mega Man X": ["Chill Penguin", "Spark Mandrill", "Armored Armadillo", "Launch Octopus", "Boomer Kuwanger", "Sting Chameleon", "Storm Eagle", "Flame Mammoth"],
      "Mega Man X2": ["Wheel Gator", "Bubble Crab", "Flame Stag", "Morph Moth", "Magna Centipede", "Crystal Snail", "Overdrive Ostrich", "Wire Sponge"],
      "Mega Man X3": ["Blizzard Buffalo", "Toxic Seahorse", "Tunnel Rhino", "Volt Catfish", "Crush Crawfish", "Neon Tiger", "Gravity Beetle", "Blast Hornet"],
      "Mega Man X4": ["Web Spider", "Cyber Peacock", "Storm Owl", "Magma Dragoon", "Frost Walrus", "Split Mushroom", "Slash Beast", "Jet Stingray"],
      "Mega Man X5": ["Grizzly Slash", "Duff McWhalen", "Squid Adler", "Izzy Glow", "Dark Necrobat", "The Skiver", "Mattrex", "Axle the Red"],
      "Mega Man Xtreme": ["Chill Penguin", "Spark Mandrill", "Storm Eagle", "Magna Centipede", "Armored Armadillo", "Wheel Gator", "Flame Stag", "Morph Moth"],
      "Mega Man X6": ["Commander Yammark", "Ground Scaravich", "Blaze Heatnix", "Blizzard Wolfang", "Rainy Turtloid", "Metal Shark Player", "Shield Sheldon", "Infinity Mijinion"],
      "Mega Man Xtreme 2": ["Wire Sponge", "Neon Tiger", "Tunnel Rhino", "Volt Catfish", "Launch Octopus", "Flame Mammoth", "Blast Hornet", "Overdrive Ostrich"],
      "Mega Man X7": ["Tornado Tonion", "Splash Warfly", "Flame Hyenard", "Ride Boarski", "Snipe Anteator", "Wind Crowrang", "Soldier Stonekong", "Vanishing Gungaroo"],
      "Mega Man X8": ["Optic Sunflower", "Dark Mantis", "Gigabolt Man-O-War", "Avalanche Yeti", "Burn Rooster", "Earthrock Trilobyte", "Bamboo Pandamonium", "Gravity Antonion"],
      "Mega Man: Maverick Hunter X": ["Chill Penguin", "Spark Mandrill", "Armored Armadillo", "Launch Octopus", "Boomer Kuwanger", "Sting Chameleon", "Storm Eagle", "Flame Mammoth"]
    },
    villainsByGame: {
      "Mega Man X": { main: ["Sigma"], side: ["Vile", "Velguarder"] },
      "Mega Man X2": { main: ["Sigma"], side: ["X-Hunters (Serges, Agile, Violen)"] },
      "Mega Man X3": { main: ["Dr. Doppler", "Sigma"], side: ["Vile", "Bit", "Byte", "Mac"] },
      "Mega Man X4": { main: ["General", "Sigma"], side: ["Repliforce", "Colonel", "Double"] },
      "Mega Man X5": { main: ["Sigma"], side: ["Zero Virus", "Dynamo"] },
      "Mega Man Xtreme": { main: ["Sigma"], side: ["Zain", "Geemel", "Techno"] },
      "Mega Man X6": { main: ["Sigma"], side: ["High Max", "Gate", "Nightmare Virus", "Isoc"] },
      "Mega Man Xtreme 2": { main: ["Berkana", "Gareth"], side: ["Sigma"] },
      "Mega Man X7": { main: ["Red"], side: ["Sigma"] },
      "Mega Man X8": { main: ["Lumine"], side: ["Sigma", "Vile"] },
      "Mega Man X: Command Mission": { main: ["Epsilon"], side: ["Professor Gaudile", "Scarface", "Great Redips"] },
      "Mega Man: Maverick Hunter X": { main: ["Sigma"], side: ["Vile", "Velguarder"] }
    },
    protagonist: "HERO: X & ZERO",
    system: "ORIGIN: SNES"
  },
  {
    id: "legends",
    code: "MML",
    title: "Mega Man Legends",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_Legends_(series)",
    years: "1997 – 2000",
    shortDesc: "A 3D action-adventure set on a flooded world of ancient ruins.",
    summary:
      "Thousands of years after a global catastrophe, Mega Man Volnutt explores flooded islands and buried cities for Refractors alongside Roll Caskett and Professor Caskett. This 3D adventure world mixes ruined-supertechnology mystery, open-town exploration, and clashes with the lovable Bonne pirate family.",
    highlights: [
      "Brought Mega Man into full 3D exploration and town-based adventure.",
      "Introduced fan-favorite villains Tron Bonne and the Servbots.",
      "Earned a dedicated cult following for its expressive art style and dungeon design."
    ],
    games: [
      { title: "Mega Man Legends", year: "1997", summary: "Mega Man Volnutt crash-lands on Kattelox Island and uncovers both Refractor ruins and a threat beneath the city. Real-time weapon combat, locked-on 3D action, town errands, and dungeon exploration distinguish this first Legends adventure." },
      { title: "The Misadventures of Tron Bonne", year: "1999", summary: "This character-focused prequel follows Tron Bonne as she uses the Servbots to rescue her brothers and pay off their debt. Shopping, vehicle construction, robberies, and puzzle-driven missions reveal the Bonne family's resourceful side." },
      { title: "Mega Man Legends 2", year: "2000", summary: "Volnutt leaves Kattelox to join Roll's search for the legendary Mother Lode. Larger ruins, stronger weapons, and a growing mystery around the Carbon population lead toward a climactic expedition and an unresolved cliffhanger." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man Legends": { main: ["The Master"], side: ["Tron Bonne", "Teisel Bonne", "Bon Bonne", "Servbots"] },
      "The Misadventures of Tron Bonne": { main: ["Lex Loath"], side: ["Teisel Bonne", "Bon Bonne", "Tumbleweed"] },
      "Mega Man Legends 2": { main: ["Sera"], side: ["Tron Bonne", "Gatz", "Glyde", "Geo"] }
    },
    protagonist: "HERO: MEGA MAN VOLNUTT",
    system: "ORIGIN: PS1"
  },
  {
    id: "bn",
    code: "MMBN",
    title: "Battle Network",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_Battle_Network_(series)",
    years: "2001 – 2006",
    shortDesc: "An alternate timeline built around grid-based tactical RPG combat.",
    summary:
      "In an alternate world where networked computers are more central than robotics, Lan Hikari and his NetNavi MegaMan.EXE combat viruses and cyber-terrorists from the real world. Customizable Battle Chips and 6x3 action grids turn every encounter into a fast duel of positioning, timing, and deck strategy.",
    highlights: [
      "Combined real-time action with deck-building strategy on a 6x3 battle grid.",
      "Spawned 6 mainline games, competitive link battles, and a popular anime series.",
      "Reimagined classic Robot Masters as digital NetNavis."
    ],
    games: [
      { title: "Mega Man Battle Network", year: "2001", summary: "Lan and MegaMan.EXE investigate a string of network attacks tied to a dangerous artificial intelligence. The debut combines school-life exploration with real-time Battle Chip combat and an opening look at a globally connected PET network." },
      { title: "Mega Man Battle Network 2", year: "2001", summary: "Lan gains Style Changes and confronts stronger viruses while Gospel tries to overwrite the Net. Expanded chips, enemies, and post-game goals deepen the deck-building tactics introduced in the original." },
      { title: "Mega Man Battle Network 3", year: "2002", summary: "Blue and White editions provide exclusive chips and opponents around the N1 Grand Prix. Lan and MegaMan face WWW's Alpha experiment while the tournament, UnderSquare, and secret Net areas widen the adventure." },
      { title: "Mega Man Battle Network 4", year: "2003", summary: "Tournament storylines and Soul Unisons let MegaMan borrow the abilities of allies. Dark Chips add high-risk power, forcing Lan to balance competitive combat, moral choices, and the return of destructive forces." },
      { title: "Mega Man Battle Network 5", year: "2004", summary: "Nebula occupies Lan's network, so MegaMan leads Liberation Missions through enemy-controlled panels. Team Navi partners and paired team actions make tactical control and chip timing central to the campaign." },
      { title: "Mega Man Battle Network 6", year: "2006", summary: "Lan relocates to Cyber City and gains Cross transformations that combine MegaMan with Beast Out abilities. The concluding chapter expands link systems while bringing old rivals and new threats into its network crisis." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man Battle Network": { main: ["LifeVirus"], side: ["Mr. Match", "FireMan.EXE", "Bass.EXE", "WWW"] },
      "Mega Man Battle Network 2": { main: ["Gospel"], side: ["ShadeMan.EXE", "FreezeMan.EXE", "AirMan.EXE", "Thugs"] },
      "Mega Man Battle Network 3": { main: ["Alpha"], side: ["Bass.EXE", "Dr. Wily", "BubbleMan.EXE", "World Three"] },
      "Mega Man Battle Network 4": { main: ["Nebula Grey"], side: ["ShadeMan.EXE", "Dark Chip Syndicate", "LaserMan.EXE"] },
      "Mega Man Battle Network 5": { main: ["Nebula"], side: ["Dark MegaMan", "ShadeMan.EXE", "Laserman.EXE", "CosmoMan.EXE"] },
      "Mega Man Battle Network 6": { main: ["Professor"], side: ["Bass.EXE", "Colonel.EXE", "Falzar or Gregar", "WWW remnants"] }
    },
    protagonist: "HERO: LAN & MEGAMAN.EXE",
    system: "ORIGIN: GBA"
  },
  {
    id: "zero",
    code: "MMZ",
    title: "Mega Man Zero",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_Zero_(series)",
    years: "2002 – 2005",
    shortDesc: "High-speed, punishing handheld action starring Zero in a dystopian future.",
    summary:
      "Awakened a century after the X era, Zero finds Neo Arcadia enforcing peace through a brutal system that drives Reploids into exile. As the Resistance's legendary warrior, he uses cybernetic weapons and Cyber-Elf resources while Ciel exposes the history and political cost behind the regime.",
    highlights: [
      "Praised for razor-sharp 2D controls, challenging bosses, and a cohesive four-game arc.",
      "Introduced the Cyber-Elf upgrade system and elemental weapon chips.",
      "Followed directly by Mega Man ZX and ZX Advent on the Nintendo DS."
    ],
    games: [
      { title: "Mega Man Zero", year: "2002", summary: "Ciel awakens Zero from suspended animation to defend the Resistance against Neo Arcadia. Elemental weapons, mission rankings, and Cyber-Elf upgrades establish a faster, more punishing action formula." },
      { title: "Mega Man Zero 2", year: "2003", summary: "The Resistance relocates after a desperate struggle, while former guardian Elpizo seeks a dangerous source of power. Zero develops a reputation as the force capable of defeating Neo Arcadia's Eight Gentle Judges." },
      { title: "Mega Man Zero 3", year: "2004", summary: "Omega emerges alongside the long-imprisoned Dr. Weil, exposing the true designers of the modern world. Weapon chips, cyber-shield systems, and secret mission objectives deepen a story of inherited responsibility." },
      { title: "Mega Man Zero 4", year: "2005", summary: "Dr. Weil creates a makeshift human refuge named Area Zero and begins the Ragnarok project above Earth. Zero mounts a final Resistance campaign that resolves the struggle over Neo Arcadia and Weil's immortality." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man Zero": { main: ["Copy X"], side: ["Harpuia", "Fefnir", "Leviathan", "Phantom"] },
      "Mega Man Zero 2": { main: ["Elpizo"], side: ["The Dark Elf", "Harpuia"] },
      "Mega Man Zero 3": { main: ["Omega", "Dr. Weil"], side: ["Copy X MK.II", "Dark Elf", "Eight Gentle Judges"] },
      "Mega Man Zero 4": { main: ["Dr. Weil"], side: ["Craft", "Ragnarok", "Einherjar Eight Warriors"] }
    },
    groupsByGame: {
      "Mega Man Zero 3": {
        "Eight Gentle Judges": [
          "Blizzack Staggroff",
          "Childre Inarabitta",
          "Blazin' Flizard",
          "Deathtanz Mantisk",
          "Tretista Kelverian",
          "Cubit Foxtar",
          "Volteel Biblio",
          "Hellbat Schilt"
        ]
      },
      "Mega Man Zero 4": {
        "Einherjar Eight Warriors": [
          "Sol Titanion",
          "Pegasolta Eclair",
          "Fenri Lunaedge",
          "Tech Kraken",
          "Popla Cocapetri",
          "Mino Magnus",
          "Heat Genblem",
          "Noble Mandrago"
        ]
      }
    },
    protagonist: "HERO: ZERO",
    system: "ORIGIN: GBA"
  },
  {
    id: "sf",
    code: "MMSF",
    title: "Star Force",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_Star_Force_(series)",
    years: "2006 – 2008",
    shortDesc: "The spiritual successor to Battle Network set among electromagnetic waves.",
    summary:
      "Two centuries after Battle Network, Geo Stelar overcomes isolation by merging with the alien FM-ian Omega-Xis. Their Wave Change becomes Mega Man, allowing Geo to travel the Electromagnetic Wave World and protect a connected Earth from FM-ians, Wizards, and Meteor threats.",
    highlights: [
      "Shifted Battle Network's side-view grid to a dynamic behind-the-back 3D perspective.",
      "Focused on themes of friendship and overcoming isolation through the BrotherBand system.",
      "Ran across three mainline entries on the Nintendo DS."
    ],
    games: [
      { title: "Mega Man Star Force", year: "2006", summary: "Geo's first Wave Change with Omega-Xis introduces cards, lock-on shooting, and BrotherBand links. A grieving son and a runaway alien join forces to stop the FM-ians and learn why Omega-Xis came to Earth." },
      { title: "Mega Man Star Force 2", year: "2007", summary: "Ancient Murian technology and a new group of EM entities split Earth between restoration and destruction. Tribe transformations replace simple forms with elemental identities tied to cards and combat abilities." },
      { title: "Mega Man Star Force 3", year: "2008", summary: "Meteor G and Dealer expose a new form of corrupted EM energy called Noise. Geo can sacrifice stability for powerful Noise Changes while Brother links, Finalized forms, and hidden quests shape the conclusion." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man Star Force": { main: ["Cepheus", "FM King"], side: ["Cancer", "Wolf", "Taurus", "Pegasus"] },
      "Mega Man Star Force 2": { main: ["Le Mu"], side: ["Dark Phantom", "Rogue", "Hyde", "Solo"] },
      "Mega Man Star Force 3": { main: ["Meteor G", "Mr. King"], side: ["Dealer", "Sirius", "Jack Corvus", "Queen Virgo"] }
    },
    protagonist: "HERO: GEO STELAR",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "zx",
    code: "MMZX",
    title: "Mega Man ZX",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_ZX_(series)",
    years: "2006 – 2007",
    shortDesc: "A post-heroic DS action series built around transforming Mega Men.",
    summary:
      "Set centuries after the Zero series, ZX follows couriers Vent and Aile as humans and Reploids negotiate a fragile peace. When the pair inherit the sentient Biometals Model X and Model Z, they gain the ability to transform and confront Serpent's ambitions.",
    highlights: [
      "Mega Man ZX (2006) introduced the ability to transform through living Biometal data.",
      "Vent and Aile offered a dual-protagonist structure with branching routes.",
      "The interconnected maps and upgradable forms evolved the exploration of the Zero formula.",
      "ZX established a bridge between the Zero timeline and its direct sequel.",
      "The series expanded the conflict between humans, Reploids, and the mysterious Mavericks."
    ],
    games: [
      { title: "Mega Man ZX", year: "2006", summary: "Vent or Aile combines Model X and Model Z into a powered Mega Man to recover stolen Biometal data. Interconnected maps, selectable forms, and branching routes evolve the exploration and boss structure of the Zero formula." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man ZX": { main: ["Serpent"], side: ["Prometheus", "Pandora", "Leviathan", "Hivolt"] }
    },
    protagonist: "HERO: VENT & AILE",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "zx-advent",
    code: "MMZA",
    title: "Mega Man ZX Advent",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_ZX_Advent",
    years: "2007",
    shortDesc: "A darker ZX sequel centered on Hunters, rival Mega Men, and choices.",
    summary:
      "ZX Advent follows Grey or Ashe, a young Hunter awakened to the power of Model A, a Biometal built to copy and transform into defeated Mega Men. Rival Pseudoroids, Prometheus, Pandora, and the Game of Destiny expand the consequences of Serpent's experiments.",
    highlights: [
      "Grey and Ashe became the two selectable protagonists.",
      "Model A introduced an experimental ability to mimic other Mega Men.",
      "Rival Pseudoroids transformed the boss structure and later became playable forms.",
      "Prometheus and Pandora deepened the mystery surrounding Serpent and the Game of Destiny.",
      "The game concluded the ZX story arc with multiple possible outcomes."
    ],
    games: [
      { title: "Mega Man ZX Advent", year: "2007", summary: "Grey or Ashe gains Model A and can absorb defeated Pseudoroids to use their weapons and mobility. Boss-focused transformation, rival Hunters, and choices involving fate lead to the climactic end of the ZX timeline." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man ZX Advent": { main: ["Albert"], side: ["Prometheus", "Pandora", "Siarnaq", "Master Thomas"] }
    },
    protagonist: "HERO: GREY & ASHE",
    system: "ORIGIN: NINTENDO DS"
  },
  {
    id: "world",
    code: "MMW",
    title: "Mega Man World (Game Boy)",
    mmkbUrl: "https://megaman.fandom.com/wiki/Mega_Man_World_series",
    years: "1991 – 1995",
    shortDesc: "Compact Game Boy adventures that adapted Classic Series action for handhelds.",
    summary:
      "The Mega Man World series brought the Classic formula to Nintendo handhelds, combining remixed console stages with original Robot Masters and portable-only conflicts. Across five compact campaigns, Mega Man adapts to technical limits and increasingly unusual threats outside Dr. Wily's typical plans.",
    highlights: [
      "Mega Man: Dr. Wily's Revenge (1991) was the first portable Mega Man adventure.",
      "Four main World titles reworked NES stages and introduced portable-only boss selections.",
      "Mega Man IV and V experimented with Mega Man's Black Hole Bomb and the Mega Maniax.",
      "The games provided an early example of a console platformer adapted specifically for handheld play."
    ],
    games: [
      { title: "Mega Man: Dr. Wily's Revenge", year: "1991", summary: "The first Game Boy adventure mixes Robot Master stages and weapons from the NES entries into a new portable campaign. Mega Man eventually faces a rebuilt lineup and Dr. Wily's fortress, introducing the Classic series to handheld play." },
      { title: "Mega Man II", year: "1991", summary: "This original Game Boy campaign assembles eight bosses into a compact arcade-style mission before sending Mega Man after Dr. Wily. Its exclusive Robot Masters and rearranged stages establish the World line as more than direct console ports." },
      { title: "Mega Man III", year: "1992", summary: "Mega Man combines familiar characters with new Game Boy stages and Rush abilities. Proto Man becomes an active complication, and an alien Robot Master threat unfolds alongside Dr. Wily's repeated strategy." },
      { title: "Mega Man IV", year: "1993", summary: "The Game Boy entry brings Mega Man's Charge Shot and Ballade to a new set of handheld trials. Dr. Cossack appears again as a mysterious rival before Mega Man discovers the influence of Dr. Wily." },
      { title: "Mega Man V", year: "1994 (Japan: 1995)", summary: "Mega Man leaves conventional Robot Masters behind to battle the alien Stardroids and their planetary leader Terra. Mega Arms replaces copied weapons, providing a portable finale built around earned new combat techniques." }
    ],
    bossesByGame: {},
    villainsByGame: {
      "Mega Man: Dr. Wily's Revenge": { main: ["Dr. Wily"], side: ["Enker", "Cut Man", "Ice Man", "Fire Man"] },
      "Mega Man II": { main: ["Dr. Wily"], side: ["Quint", "Enker", "Crash Man", "Air Man"] },
      "Mega Man III": { main: ["Dr. Wily"], side: ["Punk", "Gamma", "Shadow Man", "Snake Man"] },
      "Mega Man IV": { main: ["Dr. Wily"], side: ["Ballade", "Dr. Cossack", "Bright Man", "Dust Man"] },
      "Mega Man V": { main: ["Terra"], side: ["Mars", "Mercury", "Venus", "Jupiter", "Saturn", "Uranus", "Pluto", "Neptune", "Sunstar", "Dr. Wily"] }
    },
    protagonist: "HERO: MEGA MAN (ROCK)",
    system: "ORIGIN: GAME BOY"
  },
  {
    id: "fan-games",
    code: "FAN",
    title: "Non-Canon Fan Games",
    bossLabel: "ROBOT MASTERS",
    referenceUrl: "https://megamanfanon.fandom.com/wiki/Mega_Man_Fanon_Wiki",
    referenceLabel: "Mega Man Fanon Wiki",
    years: "2013 – 2017",
    shortDesc: "Fan-made adventures inspired by the Blue Bomber, outside official canon.",
    summary:
      "These independent fan projects pay tribute to Mega Man's classic action-platforming formula. They are community-created, non-canon games and are listed separately from Capcom's official series.",
    highlights: [
      "Mega Man Unlimited is a fan-made NES-style platformer released in 2013.",
      "Mega Man Rock Force is a fan-made classic-style platformer released in 2017.",
      "These games are community projects and are not part of official Mega Man canon."
    ],
    games: [
      {
        title: "Mega Man Unlimited",
        year: "2013",
        canon: false,
        referenceUrl: UNLIMITED_URL,
        summary:
          "A fan-made platformer inspired by the NES-era games, with original stages, Robot Masters, and weapons. Its retro presentation and demanding action make it a standalone tribute rather than an official series entry."
      },
      {
        title: "Mega Man Rock Force",
        year: "2017",
        canon: false,
        referenceUrl: ROCK_FORCE_URL,
        summary:
          "A fan-made classic-style platformer featuring original Robot Masters and stages. It is an independent community project, separate from the official Mega Man timeline."
      }
    ],
    bossesByGame: {
      "Mega Man Unlimited": [
        "Nail Man",
        "Tank Man",
        "Jet Man",
        "Glue Man",
        "Trinitro Man",
        "Rainbow Man",
        "Yo-Yo Man",
        "Comet Woman",
        "Yoku Man"
      ],
      "Mega Man Rock Force": [
        "Crypt Man",
        "Pulse Man",
        "Virus Man",
        "Boom Man",
        "Photon Man",
        "Shock Man",
        "Circuit Man",
        "Charade Man",
        "Terror Man",
        "Thrill Man",
        "Plague Man",
        "War Man",
        "Thermo Man",
        "Power Man",
        "Port Man",
        "Flare Man",
        "Death Man",
        "Fish Man",
        "Polar Man"
      ]
    },
    villainsByGame: {
      "Mega Man Unlimited": {
        main: ["Dr. Wily"],
        side: ["Forkift", "Platypressor", "Laser Devil", "Yoku Man"]
      },
      "Mega Man Rock Force": {
        main: ["Justice Man"],
        side: [
          "Terror Man",
          "Thrill Man",
          "Plague Man",
          "War Man",
          "Thermo Man",
          "Power Man",
          "Port Man",
          "Flare Man",
          "Death Man",
          "Fish Man",
          "Polar Man"
        ]
      }
    },
    protagonist: "HERO: MEGA MAN",
    system: "ORIGIN: FAN PROJECTS"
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
    q: "Which Mega Man series uses a 6x3 real-time tactical grid?",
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
  },
  {
    q: "Which classic companion is known for the Rush Jet and Rush Coil transformations?",
    options: ["Beat", "Treble", "Rush", "Eddie"],
    answer: 2,
    note: "Rush is Dr. Light's canine support robot and supplies several useful transformations."
  },
  {
    q: "What is Zero's original designation from the Mega Man X series?",
    options: ["Unit X-0", "The Crimson Maverick", "A legendary Reploid", "Copy X"],
    answer: 2,
    note: "Zero is presented as an exceptionally powerful Reploid created by Dr. Wily's successor-era legacy."
  },
  {
    q: "Which city is Lan Hikari's home in Mega Man Battle Network?",
    options: ["ACDC Town", "Giga City", "Central City", "Densan Town"],
    answer: 0,
    note: "Lan begins his adventures in ACDC Town before his network cases spread across the world."
  },
  {
    q: "Which Mega Man Legends heroine searches for the Mother Lode with Mega Man Volnutt?",
    options: ["Ciel", "Roll Caskett", "Tron Bonne", "Alia"],
    answer: 1,
    note: "Roll Caskett is Volnutt's mechanic and partner on their Refractor and ruin expeditions."
  },
  {
    q: "What transformation ability is unique to Grey and Ashe in Mega Man ZX Advent?",
    options: ["Noise Change", "Cross Fusion", "Model A DNA copy", "Double Gear"],
    answer: 2,
    note: "Model A can copy the data of defeated Pseudoroids and transform into their forms."
  },
  {
    q: "Which Game Boy Mega Man adventure features the alien Stardroids?",
    options: ["Mega Man III", "Mega Man IV", "Mega Man V", "Dr. Wily's Revenge"],
    answer: 2,
    note: "Mega Man V sends the Blue Bomber against Terra and the other planetary Stardroids."
  },
  {
    q: "What is Dr. Weil's ultimate orbital weapon in Mega Man Zero 4?",
    options: ["Eurasia", "Ragnarok", "Jakob", "Mugen"],
    answer: 1,
    note: "Ragnarok is the orbital weapon at the center of Dr. Weil's final Zero-series plan."
  }
];

export function normalizeEras(eras = ERAS) {
  return eras.map((era) => ({
    ...era,
    games: Array.isArray(era.games) ? era.games : [],
    bossesByGame: era.bossesByGame ?? {},
    villainsByGame: era.villainsByGame ?? {},
    groupsByGame: era.groupsByGame ?? {}
  }));
}

export function getEraBosses(era, gameTitle) {
  return era?.bossesByGame?.[gameTitle] ?? [];
}

export function getEraVillains(era, gameTitle) {
  return era?.villainsByGame?.[gameTitle] ?? { main: [], side: [] };
}

export function getEraGroups(era, gameTitle) {
  return era?.groupsByGame?.[gameTitle] ?? {};
}

export function getMinorVillainsByEra(era) {
  if (!era) return [];

  return (era.games ?? []).flatMap((game) => {
    if (game.canon === false) return [];
    const villains = getEraVillains(era, game.title);
    if (!villains.side.length) return [];

    const groups = getEraGroups(era, game.title);
    return [{
      game: game.title,
      year: game.year,
      eraId: era.id,
      eraTitle: era.title,
      villains: villains.side.map((name) => ({
        name,
        members: groups[name] ?? []
      }))
    }];
  });
}

export function getAllMinorVillains(eras = ERAS) {
  return eras.flatMap((era) => getMinorVillainsByEra(era));
}

export function filterEras(eras, query = "") {
  const normalizedQuery = query.trim().toLowerCase();
  if (!normalizedQuery) return eras;

  return eras.filter((era) => {
    const searchable = [
      era.code,
      era.title,
      era.years,
      era.shortDesc,
      era.summary,
      ...(era.games ?? []).map((game) => `${game.title} ${game.year}`)
    ]
      .join(" ")
      .toLowerCase();
    return searchable.includes(normalizedQuery);
  });
}

export function validateData(eras = ERAS, quiz = QUIZ) {
  const warnings = [];
  eras.forEach((era) => {
    const gameTitles = new Set((era.games ?? []).map((g) => g.title));
    Object.keys(era.villainsByGame ?? {}).forEach((title) => {
      if (!gameTitles.has(title)) {
        warnings.push(`[${era.id}] villainsByGame has unknown game "${title}"`);
      }
    });
    Object.keys(era.bossesByGame ?? {}).forEach((title) => {
      if (!gameTitles.has(title)) {
        warnings.push(`[${era.id}] bossesByGame has unknown game "${title}"`);
      }
    });
    Object.keys(era.groupsByGame ?? {}).forEach((title) => {
      if (!gameTitles.has(title)) {
        warnings.push(`[${era.id}] groupsByGame has unknown game "${title}"`);
      }
    });
  });

  quiz.forEach((item, idx) => {
    if (!Array.isArray(item.options) || item.answer < 0 || item.answer >= item.options.length) {
      warnings.push(`[quiz #${idx + 1}] invalid answer index: ${item.answer}`);
    }
  });

  return warnings;
}