import assert from "node:assert/strict";
import test from "node:test";
import {
  ERAS,
  QUIZ,
  filterEras,
  getAllMinorVillains,
  getMmkbUrl,
  getMinorVillainsByEra
} from "../js/data.js";

test("minor villain archive derives side villains only from canon games", () => {
  const classic = ERAS.find((entry) => entry.id === "classic");
  const entries = getMinorVillainsByEra(classic);
  assert.ok(entries.length > 0);
  assert.ok(entries.every((entry) => entry.eraId === "classic"));
  assert.ok(entries.every((entry) => entry.villains.length > 0));
  assert.equal(entries.some((entry) => entry.game === "Mega Man & Bass: Challenger from the Future"), true);

  const allEntries = getAllMinorVillains(ERAS);
  assert.ok(allEntries.length > 0);
  assert.equal(allEntries.some((entry) => entry.game === "Mega Man Unlimited"), false);
});

test("every staged Classic and Mega Man X archive game has its full stage-boss roster", () => {
  const expectedGameCounts = { classic: 16, x: 12 };
  const expectedBossCounts = { classic: 8, x: 8 };

  const classic = ERAS.find((entry) => entry.id === "classic");
  const x = ERAS.find((entry) => entry.id === "x");
  assert.ok(classic?.games.some((game) => game.title === "Mega Man & Bass"));
  assert.ok(classic?.games.some((game) => game.title === "Mega Man Powered Up"));
  assert.ok(classic?.games.some((game) => game.title === "Mega Man & Bass: Challenger from the Future"));
  assert.ok(x?.games.some((game) => game.title === "Mega Man: Maverick Hunter X"));
  assert.ok(x?.games.some((game) => game.title === "Mega Man Xtreme"));
  assert.ok(x?.games.some((game) => game.title === "Mega Man Xtreme 2"));
  assert.ok(x?.games.some((game) => game.title === "Mega Man X: Command Mission"));

  for (const [eraId, expectedGameCount] of Object.entries(expectedGameCounts)) {
    const era = ERAS.find((entry) => entry.id === eraId);
    assert.ok(era, `Missing ${eraId} era`);
    assert.equal(era.games.length, expectedGameCount);

    for (const game of era.games) {
      const bosses = era.bossesByGame[game.title];
      if (!bosses) continue;
      assert.ok(bosses, `Missing boss roster for ${game.title}`);
      const expectedBossCount = game.title === "Mega Man"
        ? 6
        : game.title === "Mega Man: The Wily Wars"
          ? 3
          : expectedBossCounts[eraId];
      assert.equal(bosses.length, expectedBossCount);
      assert.ok(bosses.every((boss) => boss.trim().length > 0));
      assert.equal(new Set(bosses).size, bosses.length, `Duplicate boss in ${game.title}`);
    }

    const archiveTitles = new Set(era.games.map((game) => game.title));
    assert.ok(
      Object.keys(era.bossesByGame).every((title) => archiveTitles.has(title)),
      `Unexpected game roster in ${era.title}`
    );
  }
});

test("the Classic archive includes Wily Wars and its Wily Tower villains", () => {
  const classic = ERAS.find((entry) => entry.id === "classic");
  assert.ok(classic, "Missing Classic era");
  const wilyWars = classic.games.find((game) => game.title === "Mega Man: The Wily Wars");
  assert.ok(wilyWars, "Missing Wily Wars game");
  assert.match(wilyWars.year, /1994/);
  assert.deepEqual(classic.bossesByGame[wilyWars.title], ["Buster Rod G", "Mega Water S", "Hyper Storm H"]);
  assert.deepEqual(classic.villainsByGame[wilyWars.title].main, ["Dr. Wily"]);
  assert.ok(classic.villainsByGame["Mega Man 2"].side.includes("Boobeam Trap"));
  assert.ok(classic.villainsByGame["Mega Man 11"].side.includes("Wily Machine 11"));
});

test("the Classic archive includes Super Adventure Rockman and its antagonists", () => {
  const classic = ERAS.find((entry) => entry.id === "classic");
  assert.ok(classic, "Missing Classic era");
  const game = classic.games.find((entry) => entry.title === "Super Adventure Rockman");
  assert.ok(game, "Missing Super Adventure Rockman");
  assert.equal(game.year, "1995");
  assert.deepEqual(classic.villainsByGame[game.title], { main: ["Ra Moon"], side: ["Dr. Wily"] });
});

test("Mega Man Zero group villains include their individual members", () => {
  const zero = ERAS.find((entry) => entry.id === "zero");
  assert.ok(zero, "Missing Mega Man Zero era");
  assert.deepEqual(zero.groupsByGame["Mega Man Zero 3"]["Eight Gentle Judges"], [
    "Blizzack Staggroff",
    "Childre Inarabitta",
    "Blazin' Flizard",
    "Deathtank Bitaran",
    "Tretista Kelverian",
    "Cubit Foxtar",
    "Volteel Biblio",
    "Hellbat Schilt"
  ]);
  assert.deepEqual(zero.groupsByGame["Mega Man Zero 4"]["Einherjar Eight Warriors"], [
    "Sol Titanion",
    "Pegasolta Eclair",
    "Fenri Lunaedge",
    "Tech Kraken",
    "Popla Cocapetri",
    "Mino Magnion",
    "Heat Genblem",
    "Noble Mandrago"
  ]);
});

test("every archive game has main and side villain entries", () => {
  for (const era of ERAS) {
    assert.ok(era.villainsByGame, `Missing villain archive for ${era.title}`);

    for (const game of era.games) {
      const villains = era.villainsByGame[game.title];
      if (game.canon === false) {
        assert.equal(villains, undefined, `Non-canon fan game should not use the official villain archive: ${game.title}`);
        continue;
      }
      assert.ok(villains, `Missing villains for ${game.title}`);
      assert.ok(Array.isArray(villains.main) && villains.main.length > 0, `Missing main villain for ${game.title}`);
      assert.ok(Array.isArray(villains.side), `Missing side villains for ${game.title}`);
      assert.ok(
        [...villains.main, ...villains.side].every((villain) => villain.trim().length > 0),
        `Empty villain name in ${game.title}`
      );
    }

    assert.deepEqual(
      Object.keys(era.villainsByGame).sort(),
      era.games.filter((game) => game.canon !== false).map((game) => game.title).sort(),
      `Unexpected or missing villain archive in ${era.title}`
    );
  }
});

test("the fan-game archive is separate from canon and contains no duplicate titles", () => {
  const fanGames = ERAS.find((entry) => entry.id === "fan-games");
  assert.ok(fanGames, "Missing fan-game archive");
  assert.equal(fanGames.bossLabel, "ROBOT MASTERS");
  assert.equal(fanGames.referenceUrl, "https://megamanfanon.fandom.com/wiki/Mega_Man_Fanon_Wiki");
  assert.deepEqual(
    fanGames.games.map((game) => game.title),
    ["Mega Man Unlimited", "Mega Man Rock Force"]
  );
  assert.ok(fanGames.games.every((game) => game.canon === false));
  assert.ok(fanGames.games.every((game) => !fanGames.villainsByGame[game.title]));

  for (const era of ERAS) {
    const titles = era.games.map((game) => game.title.toLocaleLowerCase());
    assert.equal(new Set(titles).size, titles.length, `Duplicate game title in ${era.title}`);
  }
});

test("the Game Boy World archive lists all five handheld games", () => {
  const gameBoyEra = ERAS.find((entry) => entry.id === "world");
  assert.ok(gameBoyEra, "Missing Game Boy era");
  assert.equal(gameBoyEra.title, "Mega Man World (Game Boy)");
  assert.deepEqual(
    gameBoyEra.games.map((game) => game.title),
    [
      "Mega Man: Dr. Wily's Revenge",
      "Mega Man II",
      "Mega Man III",
      "Mega Man IV",
      "Mega Man V"
    ]
  );
});

test("every era and game provides a Mega Man Knowledge Base reference", () => {
  for (const era of ERAS) {
    const eraUrl = era.mmkbUrl ?? era.referenceUrl;
    assert.ok(eraUrl?.startsWith("https://"), `Missing reference for ${era.title}`);

    for (const game of era.games) {
      if (game.canon === false) continue;
      const gameUrl = getMmkbUrl(game.title);
      assert.ok(gameUrl.startsWith("https://megaman.fandom.com/wiki/"), `Missing MMKB reference for ${game.title}`);
      assert.ok(gameUrl.includes("_") || !game.title.includes(" "), `Invalid MMKB URL for ${game.title}`);
    }
  }
});

test("the expanded quiz remains internally consistent", () => {
  assert.ok(QUIZ.length >= 24, "Quiz should contain at least 24 questions");
  for (const question of QUIZ) {
    assert.ok(question.q.length > 0);
    assert.equal(question.options.length, 4);
    assert.ok(question.answer >= 0 && question.answer < question.options.length);
    assert.ok(question.note.length > 0);
  }
});

test("era filtering matches titles, systems, and games", () => {
  assert.deepEqual(
    filterEras(ERAS, "battle network").map((era) => era.id),
    ["bn"]
  );
  assert.deepEqual(
    filterEras(ERAS, "Mega Man X8").map((era) => era.id),
    ["x"]
  );
  assert.equal(filterEras(ERAS, "").length, ERAS.length);
  assert.equal(filterEras(ERAS, "not-a-real-era").length, 0);
});
