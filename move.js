// Carry the farms saved at the old address (jackfhebert.github.io) over to
// https://sprinkle.farm. Saves live in localStorage, which belongs to one
// address, so the new site can't see the old ones. This page is served from
// the old address (same origin, so it can read them), turns them into a
// "Move farms" code with the game's own code, and hands it to sprinkle.farm
// in a link: play.html#farms=CODE opens the paste box there, filled in.
//
// Pure apart from the injected storage, so it's unit-tested.

import { exportCode } from './vendor/js/game/movefarms.js';
import { listPlayers } from './vendor/js/game/players.js';

export const NEW_HOME = 'https://sprinkle.farm/play.html';

/** { names, code, url } for the farms on this computer; code and url are '' when there are none. */
export function planMove(storage = globalThis.localStorage) {
  let names = [];
  let code = '';
  try {
    names = listPlayers(storage).map((p) => p.name);
    code = exportCode(storage);
  } catch {
    // Storage blocked (private mode) or a broken save: nothing to carry.
  }
  return { names, code, url: code ? `${NEW_HOME}#farms=${code}` : '' };
}
