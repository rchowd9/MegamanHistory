import assert from "node:assert/strict";
import test from "node:test";
import { ERAS } from "../js/data.js";

test("every Classic and Mega Man X archive game has its full stage-boss roster", () => {
  const expectedGameCounts = { classic: 12, x: 9 };
  const expectedBossCounts = { classic: 8, x: 8 };

  const classic = ERAS.find((entry) => entry.id === "classic");
  const x = ERAS.find((entry) => entry.id === "x");
  assert.ok(classic?.games.some((game) => game.title === "Mega Man & Bass"));
  assert.ok(x?.games.some((game) => game.title === "Mega Man: Maverick Hunter X"));

  for (const [eraId, expectedGameCount] of Object.entries(expectedGameCounts)) {
    const era = ERAS.find((entry) => entry.id === eraId);
    assert.ok(era, `Missing ${eraId} era`);
    assert.equal(era.games.length, expectedGameCount);

    for (const game of era.games) {
      const bosses = era.bossesByGame[game.title];
      assert.ok(bosses, `Missing boss roster for ${game.title}`);
      assert.equal(bosses.length, game.title === "Mega Man" ? 6 : expectedBossCounts[eraId]);
      assert.ok(bosses.every((boss) => boss.trim().length > 0));
      assert.equal(new Set(bosses).size, bosses.length, `Duplicate boss in ${game.title}`);
    }

    assert.deepEqual(
      Object.keys(era.bossesByGame).sort(),
      era.games.map((game) => game.title).sort(),
      `Unexpected or missing game roster in ${era.title}`
    );
  }
});
