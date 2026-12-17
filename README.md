# Movesprinkle

Moves Sprinkle Farm saves from the old address to **https://sprinkle.farm**.

Farms are saved in the browser (localStorage), which belongs to one web
address. The game used to live at `jackfhebert.github.io/Sprinkle-farm-2/`;
that address now redirects to sprinkle.farm, so the old saves can't be
reached from the game any more. But localStorage is shared by every page on
`jackfhebert.github.io`, so this repo's GitHub Pages site,
**https://jackfhebert.github.io/Movesprinkle/**, can still read them.

Open that page on the computer (and in the browser) the kids played on. It:

1. reads every farmer's save,
2. turns them into a "Move farms" code with the game's own code
   (`FARMS1-…`), and
3. sends you to `https://sprinkle.farm/play.html#farms=<code>`, where the
   game's "Move farms" box opens filled in. Press **Bring the farms here**.

If the redirect doesn't happen, the page also shows the code to copy and
paste by hand.

What moves is what "Move farms" carries: names, pictures, farm size, gold,
upgrades, helpers, the Candy Collection and bonus-game levels. Crops start
fresh.

## Files

- `index.html`: the page.
- `move.js`: builds the link (pure, unit-tested).
- `vendor/js/`: the game's save and "Move farms" modules, copied unchanged
  from `jackfhebert/Sprinkle-farm-2` at `d9e2260` so the code matches what
  sprinkle.farm reads. Copy them again if the code format ever changes.

## Publishing

Settings → Pages → Build and deployment → Source: **Deploy from a branch**,
branch `main`, folder `/ (root)`. Don't set a custom domain on this repo:
it must stay on `jackfhebert.github.io` to see the old saves.

`npm test` runs the tests.
