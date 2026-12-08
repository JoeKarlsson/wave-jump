# Wave Jump design

How Wave Jump looks as built, for agents making visual changes. Update this file in the same commit as any visual change. There is no DECISIONS.md yet; if one is added, it outranks this file.

## Overview

A 2018 Global Game Jam race in 80s synthwave: a striped orange-to-pink sunset over a neon blue perspective grid, a glowing white wave, and a chrome "Wave JUMP" logo with script lettering. The art is painted raster images; the only drawn type is Bangers for the score and Arial for prompts. Phaser CE draws everything on a fixed 1920x1080 canvas, letterboxed in deep navy. It is not a responsive web page: touch-only devices get a plain notice instead of the game.

## Colors

| Name | Hex | Role | Source |
| --- | --- | --- | --- |
| Navy | `#0a0f3c` | Page and letterbox background; about page background | `index.html`, `assets/about.html` |
| Cream | `#edeec9` | Phaser stage background during loading; touch-device notice background; 404 background; about page text | `src/states/Boot.js`, `index.html` (`--background`), `assets/404.html`, `assets/about.html` |
| Ink | `#111111` | Text on cream (notice, 404) | `index.html` (`--ink`), `assets/404.html` |
| Score yellow | `#fff500` | Player scores | `src/states/Game.js` |
| White | `#ffffff` | "Player 1/2" score labels, icon buttons, focus rings | `src/states/Game.js`, `index.html` |
| Prompt grey | `#dddddd` | "Click or press the spacebar..." prompts | `src/states/Splash.js`, `src/states/Player1Win.js`, `Player2Win.js` |
| Loading black | `#000000` | "loading" text | `src/states/Boot.js` |
| Player 1 trail | `rgb(255, 0, 0)` | 5px particles while player 1 jumps or steers | `src/states/Game.js` |
| Player 2 trail | `rgb(0, 0, 255)` | Same for player 2 | `src/states/Game.js` |
| Pink | `#ff4fd8` | About page title | `assets/about.html` |
| Cyan | `#7fe9ff` | About page links | `assets/about.html` |

The sunset, grid, wave, gate and logo colors live in the images in `assets/images/` (sources in `design/images/`; the title is drawn from `design/images/Title Screen with Menu and Transition.png`).

## Typography

| Role | Font | Size | Weight | Where |
| --- | --- | --- | --- | --- |
| Score numbers | Bangers | 120px (canvas px) | 400 | `Game.js` |
| Score labels "Player 1/2" | Bangers | 40px | 400 | `Game.js` |
| Title prompt | Arial | 75px | 400 | `Splash.js` |
| Win-screen prompt | Arial | 40px | 400 | `Player1Win.js`, `Player2Win.js` |
| Loading text | Arial | 50px | 400 | `Boot.js` |
| Touch notice heading | Bangers | 3rem, line height 1 | 400 | `index.html` |
| Page text (notice, about, 404) | system-ui | 18px, line height 1.5 (about 1.6) | 400 | `index.html`, `assets/about.html`, `assets/404.html` |
| About headings | Bangers, letter spacing 0.02em | h1 3.5rem, h2 2rem, line height 1 | 400 | `assets/about.html` |

Bangers is self-hosted (`assets/fonts/bangers-latin.woff2`, `font-display: block` on the game page, `swap` on about). `Boot.js` waits for it before the title screen so canvas text never draws in a fallback. The logo, "Wave JUMP" and "Player N Wins" lettering are images.

## Layout

- Game: fixed 1920x1080 world (`src/main.js`), scaled with Phaser `SHOW_ALL` and centered, navy bars around it (`Boot.js`). Same on a laptop and at 2560px; only the bars change.
- Backgrounds: the 2048x1583 (4:3) art is cropped to the 16:9 world like `object-fit: cover`, centered, never stretched: `addCoverBackground` in `src/utils.js` on the title, game and win screens, and `object-fit: cover` on the HTML poster.
- Before Phaser is ready, the title background is a fixed poster letterboxed to 16:9 (`width: min(100vw, 100svh * 16 / 9)`).
- Scoreboard: player 1 at x = width/12, player 2 at x = width/1.09; labels 150px and numbers 100px above the bottom.
- Title and win screens: image centered 50px above middle, prompt 300px below middle.
- Page controls: fixed bottom-right, 12px in (or the safe-area inset), 8px gap.
- Phones and tablets (`(hover: none) and (pointer: coarse)`): the game, poster and controls are hidden and a centered cream notice says it needs a keyboard.
- About page: one column, max 36rem, padding 3rem top, 4rem bottom.

## Shapes and depth

Page control buttons: 44x44px, radius 6px, no border or shadow. About page images: radius 6px. In the canvas, depth comes from the painted perspective grid and glow in the images.

## Components

**Page controls** (`index.html` inline style; sound toggle, about link, full screen)

| Variant | Rest | Hover | Pressed | Keyboard focus | Disabled |
| --- | --- | --- | --- | --- | --- |
| Icon button | `rgb(0 0 0 / 0.55)` square, white 22px SVG icon, opacity 0.7 | Opacity 1 | Not styled | Opacity 1 and 3px white outline, 2px offset | n/a (full screen is `hidden` where unsupported) |

**Scoreboard**: white Bangers label over a big yellow Bangers number, one per side.

**Players**: both use the same `player.webp` sprite with two clones each; they are told apart only by the red or blue particle trail while moving.

**Links** (about, notice, 404): cyan on the about page with a 3px white focus outline; browser defaults on the notice and 404. The about page's closing `.links` row and the phone notice's links get 0.5rem block padding so each is a 44px tap target. Hover not styled.

## Motion

- Title screen: the logo scales to 4x and back over 3000ms, Quartic in-out, yoyo, repeating (`Splash.js`).
- Win screens: the "Player N Wins" image scales to 2x and back over 2000ms, Quartic in-out, yoyo (`Player1Win.js`, `Player2Win.js`).
- Game: the wave segments ride a sine (amplitude 100-200px) every frame; players leave 5px colored particle trails while jumping or steering. Logic steps at a fixed 60 per second (`Boot.js`).
- Reduced motion: not handled.

## Do's and don'ts

No DECISIONS.md verdicts exist yet. Patterns the code holds to:

- Do keep the synthwave art from `design/images/`; ship WebP and MP3 copies in `assets/`, never the full-size PNG or WAV (README).
- Do place in-game elements in the 1920x1080 world and keep `SHOW_ALL` letterboxing.
- Do wait for Bangers before drawing canvas text.
- Do keep the touch-only notice; the game needs two players on one keyboard.
- Do keep embedded play muted until the speaker button is pressed (`src/pageControls.js`).

## Example prompts

1. "Add a round counter to the top center of the game in `src/states/Game.js`: Bangers 40px white label over a 120px `#fff500` number, anchored 0.5, padding (10, 16), matching the scoreboard."
2. "Change the title-screen prompt in `src/states/Splash.js`: keep it centered 300px below the middle, but set it in Bangers instead of 75px Arial, still `#dddddd`."
3. "Add a fourth page-control button to `index.html`: 44x44px, `rgb(0 0 0 / 0.55)` fill, radius 6px, white 22px SVG icon, opacity 0.7 rising to 1 on hover and focus, 3px white focus outline."

## Known gaps

- No reduced-motion handling for the pulsing logo, win screens or wave.
- Pressed states of the page controls are not styled; link hover is not styled anywhere; the notice and 404 links have no custom focus ring.
- The two players are the same sprite and color at rest; only the moving trails tell them apart.
- The grey `#dddddd` prompt sits over the bright title art; its contrast has not been measured.
- Colors inside the painted images are not listed.
