import { test } from 'node:test';
import assert from 'node:assert/strict';
import { planMove, NEW_HOME } from '../move.js';
import * as M from '../vendor/js/game/movefarms.js';
import * as P from '../vendor/js/game/players.js';
import * as Save from '../vendor/js/game/save.js';
import * as G from '../vendor/js/game/rules.js';

function memory(init = {}) {
  const m = new Map(Object.entries(init));
  return { getItem: (k) => (m.has(k) ? m.get(k) : null), setItem: (k, v) => m.set(k, String(v)), removeItem: (k) => m.delete(k) };
}

test('every farm at the old address goes into one sprinkle.farm link', () => {
  const old = memory();
  const a = P.addPlayer(old, 'Sam', P.CANDY_CHOICES[2], 1000);
  Save.save({ ...G.newGame(), gold: 1234, plowLevel: 5 }, 2000, old, P.saveKeyFor(a.id));
  P.addPlayer(old, 'Max', P.CANDY_CHOICES[4], 1001);

  const plan = planMove(old);
  assert.deepEqual(plan.names, ['Sam', 'Max']);
  assert.ok(plan.url.startsWith(`${NEW_HOME}#farms=${M.PREFIX}`));

  // What sprinkle.farm does with the link: read the hash and bring the farms in.
  const there = memory();
  const hash = decodeURIComponent(new URL(plan.url).hash);
  assert.deepEqual(M.importCode(there, hash.slice('#farms='.length), 3000), ['Sam', 'Max']);
  const [sam] = P.listPlayers(there);
  assert.equal(Save.load(there, P.saveKeyFor(sam.id)).gold, 1234);
  assert.equal(Save.load(there, P.saveKeyFor(sam.id)).plowLevel, 5);
});

test('a farm from before there were farmers still moves', () => {
  const old = memory({ [Save.SAVE_KEY]: Save.serialize({ ...G.newGame(), gold: 77 }, 1) });
  const plan = planMove(old);
  assert.deepEqual(plan.names, [P.DEFAULT_NAME]);
  assert.equal(M.readCode(plan.code)[0].farm.gold, 77);
});

test('nothing saved, or storage blocked: no link', () => {
  assert.deepEqual(planMove(memory()), { names: [], code: '', url: '' });
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); }, removeItem() {} };
  assert.equal(planMove(blocked).url, '');
});
