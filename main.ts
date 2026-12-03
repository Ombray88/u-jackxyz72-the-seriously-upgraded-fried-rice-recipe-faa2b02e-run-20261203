import * as fs from 'fs/promises';
import * as path from 'path';

// Writes the Brown Butter Miso Fried Rice recipe text file to the designated output directory.
const recipe = `Brown Butter Miso Fried Rice

INGREDIENTS:
- 300g cold cooked white rice
- 2 eggs (beaten)
- 100g diced chicken
- 1 cup mixed veggies
- 3 minced garlic cloves, 2 green onions
- SAUCE: 1.5 tbsp white miso, 1 tbsp soy, 1 tsp sesame oil
- 2 tbsp unsalted butter
- 1 tsp Shaoxing wine

STEPS:
1. Whisk miso, soy sauce, and sesame oil.
2. Heat wok on high for 60s; melt 1 tbsp butter.
3. Sear chicken 3 mins until golden; remove.
4. Add remaining butter, scramble eggs 30s; remove.
5. Sauté garlic & veggies 1 min on high heat.
6. Add cold rice; break lumps, toss 2 mins.
7. Pour sauce & wine around rim; toss 1 min.
8. Return chicken & eggs; toss 30s, garnish.

VARIATIONS:
- Spicy Crisp: add 1 tbsp chili crisp.
- Truffle: swap chicken for shiitake.

TIPS:
1. Use dry day-old cold rice to avoid sogginess.
2. Cook on ultra-high heat for true smoky wok hei.
3. Pour sauce around hot pan rim to caramelize.`;

async function main() {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';
  await fs.mkdir(outputDir, { recursive: true });
  const outputPath = path.join(outputDir, 'entry.txt');
  await fs.writeFile(outputPath, recipe, 'utf8');

  console.log(`Successfully wrote recipe (${recipe.length} characters) to ${outputPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
