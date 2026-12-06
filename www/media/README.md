# Title-screen art & video

The title screen loads its picture and looping video from Higgsfield online.
To make them work offline, save them here as `title.png` and `title.mp4` and commit.
Files in this folder are used first; if none load, the game's own drawn title screen appears.
Character voice lines work the same way: files like `voice/title1.mp3` or `voice/ok1.mp3` are used before the online copies.

# Painted game art (`art/`)

The ship, enemies, bosses, crew portraits and planets are paintings made with SpriteCook in the style of the title picture.
The game draws each one in place of its old hand-drawn shape; if a file is missing or still loading, the hand-drawn version appears instead, so nothing breaks.

- `art/ship.webp`: Hajun's ship. Engine flames, bought weapon parts and the shield bubble are still drawn on top by the game.
- `art/enemy/`: the seven Null enemy types (`drone`, `swooper`, `tank`, `sniper`, `spinner`, `mine`, `carrier`). They face down toward the player; spinners and mines turn, swoopers tilt as they dive. Each sector still tints their glowing cores.
- `art/boss/`: the seven Guardians. The Gridlock Hydra is built from a body and one head picture (each head can be destroyed), and the Chrono Wyrm from a head and a gear segment, so they can still move like before.
- `art/portrait/`: crew faces for dialogs and panels. Hajun has calm, happy and worried faces; the others have one face each.
- `art/planet/`: eight planets. The game picks the one closest to the colour it needs and draws the rings around it.

The original paintings and their SpriteCook IDs are in `art-src/spritecook/` (`spritecook-assets.json`).
