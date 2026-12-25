import assert from "node:assert/strict";
import test from "node:test";
import { ERAS, QUIZ, filterEras, getMmkbUrl } from "../js/data.js";

test("every staged Classic and Mega Man X archive game has its full stage-boss roster", () => {
  const expectedGameCounts = { classic: 14, x: 12 };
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
      assert.equal(bosses.length, game.title === "Mega Man" ? 6 : expectedBossCounts[eraId]);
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

test("every archive game has main and side villain entries", () => {
  for (const era of ERAS) {
    assert.ok(era.villainsByGame, `Missing villain archive for ${era.title}`);

    for (const game of era.games) {
      const villains = era.villainsByGame[game.title];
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
      era.games.map((game) => game.title).sort(),
      `Unexpected or missing villain archive in ${era.title}`
    );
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
    assert.ok(era.mmkbUrl?.startsWith("https://megaman.fandom.com/wiki/"), `Missing MMKB reference for ${era.title}`);

    for (const game of era.games) {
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
