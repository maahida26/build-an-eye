# Build an eye

An educational web game about how eyes are adapted to the places animals live. The player picks an animal, lands in its habitat, spends 50 tokens designing an eye, and sees the habitat redrawn through that eye. Then they test the design, get a score with a tip, and compare it with the real animal's eye.

The game uses native JavaScript modules and Canvas. No install or build step is needed. From the project folder run `python3 -m http.server 8000 --bind 127.0.0.1` and open [the game](http://127.0.0.1:8000/). Opening the HTML directly can block module loading. Only the optional Google Fonts need internet access.

---

## What the player sees

1. **Home screen:** the title, a four-step "How to play" section explaining the tokens, and four animal cards with thumbnail pictures of each habitat.
2. **Animal screen:** reached by clicking a card. The URL hash changes to `#cat`, `#dragonfly`, `#dragon` or `#falcon`, so each animal can be linked to directly.
   - A large picture of the habitat with two view buttons: **"Through the [animal]'s eye"** (the player's design) and **"Through the human eye"** (for comparison).
   - Four readout tiles under the picture: Light, Sharpness, Color, View.
   - The control panel with the token meter (tokens left out of 50) and all the eye parameters. Each parameter has a "What is this?" dropdown with the biology description.
   - A **Test my eye** button.
3. **Results:** shown after Test my eye.
   - The score out of 100, a grade, whether the animal found its target, and a bar for each scoring factor.
   - A tip about the weakest factor.
   - A card about the real animal's eye: its settings, its token cost and score, and facts about it.
   - A "See through the real eye" button, which loads the real settings into the controls, and a "Try another animal" button.

Changing any control hides the results, because the design has changed and needs testing again.

---

## The four animals

| Key (URL hash) | Animal | Habitat | Light level `L` | Target to find |
|---|---|---|---|---|
| `cat` | Cat | Backyard at night | 0.12 | Mouse hiding by the fence |
| `dragonfly` | Dragonfly | Sunny pond | 1.0 | Gnats, some at the far edges of the view |
| `dragon` | Stoplight loosejaw dragonfish | Deep sea | 0.05 | Shrimp visible only in its red searchlight |
| `falcon` | Peregrine falcon | High above farmland | 1.0 | Tiny pigeon far below |

The dragonfly replaced a box jellyfish that was in the first version.

---

## Eye parameters and token costs (50-token budget)

| Parameter | Control | Cost |
|---|---|---|
| Type of eye | Buttons | Pit & pinhole 2, Compound 10, Camera 10 |
| Aperture | Slider 0–10 | 1 per step |
| Aperture variability | Slider 0–6 | 1 per step |
| Photoreceptor density (camera and compound) | Slider 0–20 | 1 per step |
| Rod-to-cone ratio (camera) | All Cones, Low, Medium, High, All Rods | Free |
| Rods | Slider 0–10 | 1 per step |
| Cones | Slider 0–10 | 1 per step (the rod to cone ratio is shown under it) |
| Rod length | Slider 0–8 | 1 per step |
| Color vision | Buttons | Mono 0, Di 4, Tri 8, Tetra 12, 5 or more 16 |
| Eye position | Slider 0 (facing forward) to 10 (on the sides) | Free (a trade-off) |
| Tapetum lucidum | Buttons | None 0, Yes 6 |
| Bioluminescence | Buttons on all eye types | No 0, Yes 6 |
| Multizonality | Compound only | No 0, Yes 10 |

Each eye type has its own draft and 50-token budget for the current animal. Switching types restores the corresponding settings, even when the previous design has spent all 50 tokens. Testing evaluates only the selected draft. Loading a real eye replaces the draft for its type. Changing animals or reloading starts fresh, except when the host restores a hot snapshot.

All types have aperture and color vision. Pit & pinhole uses rods and cones. Compound eyes use density as the receptor count, with fixed aperture variability (0) and a fixed wide view (position 10). Multizonality affects the budget and energy score only.

Camera uses density for the combined number of rods and cones. The five ratio settings allocate 0%, 1/6, 1/2, 4/5 or 100% of density to rods and the rest to cones. Fractional amounts are kept for simulation. At Medium, density 20 reproduces 10 rods and 10 cones. The preset table below shows equivalent counts. Cat uses 10 High, dragonfish 10 All Rods and falcon 12 Low. Rod length remains independent. Unavailable settings stay at zero.

Everything at maximum adds up to well over 50, which forces trade-offs. The game won't let the player go over budget: sliders stop at the remaining amount, and parameter buttons the player can't afford are greyed out.

By request, the parameter descriptions explain **only the biology**. All instructions about tokens are in the home page's "How to play" section. Please keep it that way.

---

## How the simulation works

All of this is in the `stats()` function. The numbers are tuned for gameplay and are not physically exact.

**Light (exposure `E`)**
```
S  = gather[type] × (0.4 + aperture×0.16) × (0.3 + rods×0.35 + cones×0.12) × (1 + rodLength×0.12) × (tapetum ? 1.6 : 1)
E0 = L × S / 1.5
```
gather: pinhole 0.15, compound 0.5, camera 1.

**Aperture variability** then pulls `E0` toward a comfortable 1.3, by up to a factor of `2^(variability×0.5)` (up to 8× at 6).

Exposure ranges:
- Below 0.35: nearly black.
- 0.35 to 0.7: dim and grainy (the picture gets darker and noisier).
- 0.7 to 3: good.
- Above 3: washed out (the picture fades toward white).

**Sharpness `A`** (0–1)
```
A = sharp[type] × min(1, 0.25 + 0.075 × receptors)
```
sharp: pinhole 0.12, compound 0.35, camera 1.

`receptors` depends on the light. In bright scenes (`L ≥ 0.3`) it is the number of cones. In dim scenes it is (cones + rods) × 0.3, because cones barely work in the dark and rods pool their signals.

What sharpness looks like:
- Blur is drawn by shrinking the picture and enlarging it again.
- Compound eyes are drawn as a mosaic of dots instead.

**Color**
- With **zero cones the player sees in gray**, whatever color vision they chose. The one exception is red light (below).
- Monochromacy shows grayscale.
- Dichromacy uses a red-green colorblindness filter.
- Trichromacy shows normal color.
- Tetrachromacy and "5 or more" increase saturation and reveal a hidden **ultraviolet layer** in violet (UV patterns on the falcon's pigeon and on the dragonfly's lily flowers).
- Rod-heavy eyes and dark scenes reduce saturation.

**Red light (dragonfish):** if the player enabled bioluminescence and chose two or more pigment classes, the red searchlight layer is drawn even with zero cones (in gray). This matches the real loosejaw, which sees red using rod pigments rather than cones.

**Eye position**
- Facing forward narrows the view, with black edges at the sides, but gives more depth vision.
- On the sides shows the full width, with a faint dark strip in the middle where the two eyes overlap only a little.
- The readout converts this into rough degrees of view and of depth vision.

**Through the human eye:** a sharp trichromat view, with brightness set by the scene's real light level.

---

## Scoring

The `score()` function computes factors from 0 to 1 and weights them differently for each animal (the `w` field in `ANIMALS`):

- **bright:** 1 if exposure is in the good range, falling off on either side.
- **sharp:** sharpness divided by the sharpness the animal needs (`need.A`).
- **color:** color classes divided by what the animal needs (`need.col`).
- **red:** dragonfish only. 1 if the searchlight is on and the player can see red light. In other habitats bioluminescence only affects the budget and energy score.
- **view:** how close eye position is to the animal's ideal (`need.pos`).
- **energy:** unspent tokens, with 25 or more unspent counting as full marks. Eyes are costly, so a cheap eye can score well.

Grades:

| Score | Grade |
|---|---|
| 85 or more | "Evolution approves" |
| 65 to 84 | "A survivor" |
| 40 to 64 | "Struggling" |
| Below 40 | "Wouldn't last a day" |

The yes/no message about finding the target comes from each animal's `spot()` rule.

The real animals' settings, which are also the "See through the real eye" presets:

| Animal | Type | Ap | Ap. var. | Rods | Cones | Rod length | Color | Position | Tapetum | Bioluminescence | Cost |
|---|---|---|---|---|---|---|---|---|---|---|---|
| Cat | Camera | 8 | 6 | 8 | 2 | 4 | Di | 2 | Yes | No | 48 |
| Dragonfly | Compound | 7 | 0 | 0 | 10 | 0 | 5 or more | 10 | No | No | 43 |
| Dragonfish | Camera | 10 | 0 | 10 | 0 | 4 | Di (rod pigments) | 6 | Yes | Yes | 50 |
| Falcon | Camera | 4 | 3 | 2 | 10 | 1 | Tetra | 5 | No | No | 42 |

Insects have no rods or cones. In the game, the dragonfly's photoreceptors count as cones, and its facts explain this to the player.

---

## Editing the game text

Open a file in [copy/](copy/), edit the text below its `##` heading, save and refresh the game. No rebuild is needed.

| File | What to edit |
|---|---|
| [parameters.md](copy/parameters.md) | Every “What is this?” description, parameter labels, slider endpoints and eye and color options |
| [animals.md](copy/animals.md) | Names, habitats, missions, success and failure messages and facts |
| [feedback.md](copy/feedback.md) | Grades, tips, scoring labels and real-eye comparisons |
| [general.md](copy/general.md) | Home page, instructions, buttons, readouts, accessibility labels and metadata |

Keep the `##` headings and placeholders such as `{animal}` intact. The headings identify each field, including numbered items such as `cat.facts.0`. You can edit the text without quotes or JavaScript escaping.

```markdown
## descriptions.aperture

The **aperture** controls how much *light* enters the eye.

- First point
- Second point
```

Use `**bold**`, `*italic*` or `***both***`. For descriptions, introductions, instructions, facts and tips, blank lines separate paragraphs and lines beginning with `- ` make bullet lists. Keep labels and buttons to a single line. Use Markdown when pasting formatted text. Raw HTML displays literally.

The camera ratio uses `{rods} {cones}` to combine the two separate descriptions in `parameters.md`. You can replace that whole expression with independent wording. Compound eyes share the aperture and photoreceptor density descriptions.

[COPY_REVIEW.md](COPY_REVIEW.md) tracks editorial decisions. The game loads the four Markdown files through `ui/copy.js` and renders the supported formatting with `ui/markdown.js`.

## Code map

- `index.html` and `style.css` hold the page structure and responsive styles.
- `main.js` registers animals, handles URL hashes, drafts and optional Claude hot snapshots, and schedules rendering.
- `animals/*.js` each define one habitat drawing, its objective, scoring weights, real eye and facts. Add its text to `copy/animals.md`. Import a new animal in `main.js` and add its URL key to `ANIMALS`.
- `eyes/*.js` define base cost, optical properties, available parameter keys, optional control overrides and drawing effects. Register new types in `engine/simulation.js` and update the eye type description.
- `engine/simulation.js` holds defaults, costs and vision math. Keep real presets within budget when changing costs.
- `engine/rendering.js` caches scene layers and applies visual effects. `engine/scoring.js` evaluates the design.
- `ui/controls.js` builds the panel and readouts. `ui/results.js` handles grades, tips and comparisons.

## History of requests so far

1. Built the original game: four animals (cat, box jellyfish, loosejaw dragonfish, peregrine falcon), 50 tokens, the parameters from the original brief, live view, scoring and real eyes.
2. Replaced the box jellyfish with a dragonfly.
3. Removed token instructions from the parameter descriptions and moved them to a How to play section on the home page.
4. Added the aperture variability parameter.
5. Renamed the view buttons to "Through the [animal]'s eye" and "Through the human eye".
6. Added a fifth color vision option, "5 or more", and gave it to the dragonfly.

---

## Open questions and things to check

- **Eye position description:** the original brief had this as "Eye position?" with no text, so the current description was written from scratch. Check that it matches what the team wants.
- **Eye types:** the original brief said there are 10 fundamentally different eye types but was cut off there. The game offers three (camera, compound, pit & pinhole) and says there are about 10 in total.
- **Color vision request:** the request for more than four color classes said "dragonfish". It was taken to mean the **dragonfly**, since the loosejaw dragonfish sees few colors. Confirm this with whoever asked.
- **Science checks before students use it:**
  - Whether the loosejaw dragonfish has a tapetum (the game says it has "a reflective layer behind the retina").
  - The exact number of dragonfly opsins and ommatidia (the game keeps these vague on purpose).
  - The settings chosen for each real eye, which are judgment calls for the game.
- **Simplifications:** the pictures are drawn with code, the light and sharpness math is invented for gameplay, and "Through the human eye" is approximate.
- **Possible next steps:**
  - More animals.
  - A side-by-side split view of the animal's eye and the human eye.
  - A teacher or answer page.
  - Sound.
  - Saving designs.
