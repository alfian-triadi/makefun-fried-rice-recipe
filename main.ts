// The Seriously Upgraded Fried Rice Recipe — make.fun entry.
// Writes one complete fried rice recipe as text to /output/entry.txt.
// The text is fixed and deterministic, so both grader runs produce
// the same file. No input, no network, no secrets.
import { mkdirSync, writeFileSync } from "node:fs";

const RECIPE = `SMOKY KECAP FRIED RICE
2 cups cold day-old rice, grains separated.
Sauce: 1 tbsp soy, 1 tbsp kecap manis, 1 tsp fish sauce, 1 tsp Shaoxing, 1/2 tsp sesame oil, 1 tsp chilli.
150g chicken thigh, 2 eggs, 3 garlic cloves, 2 shallots, 1 red chilli, 2 spring onions, 1/2 cup peas, 1/2 cup carrot.
1. Mix sauce. Beat eggs with salt.
2. Smoking-hot wok, 1 tbsp oil: sear chicken 3 min till charred; remove.
3. Medium-high: garlic, shallot, chilli 30 sec.
4. Egg in, swirl 20 sec, scramble; push aside.
5. Rice in, press flat, high heat 2 min to char; toss.
6. Sauce round the hot wok edge, toss 1 min till grains glaze.
7. Chicken, peas, carrot back; toss 1 min. Off heat: spring onions, lime.
Variations: (a) Prawn-pineapple: 150g prawns, 1/2 cup pineapple. (b) Shiitake-miso: 200g shiitake, 1 tsp miso in the sauce.
Tips: (1) Day-old cold rice; fresh rice steams and clumps. (2) Never crowd the wok; fry in batches so grains crisp. (3) Sauce round the hot edge, never on the rice; it caramelises.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", RECIPE, "utf8");
console.log(`Wrote ${RECIPE.length} characters to /output/entry.txt`);
