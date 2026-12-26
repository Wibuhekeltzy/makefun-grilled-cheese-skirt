// Parmesan Skirt, Folded Over — one line, cookable as written:
// bread named, cheese weighed, fat on the crust, low-and-slow timing,
// and the trick last: a lacy parmesan skirt fried in the same pan.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const recipe =
  "Mayo the outsides of thick sourdough, fill edge to edge with 40g grated Gruyère + 40g sharp cheddar, cook covered on low 4 minutes a side, then fry a lacy parmesan skirt and fold it over the crust.";

const checks: Record<string, boolean> = {
  fitsGate: recipe.length <= 200,
  exactLength: recipe.length === 197,
  oneLine: !/[\r\n]/.test(recipe),
  oneSentence: recipe.endsWith(".") && !recipe.slice(0, -1).includes("."),
  cleanSpacing: recipe === recipe.trim() && !recipe.includes("  "),
  breadNamed: recipe.includes("thick sourdough"),
  cheeseWeighed: recipe.includes("40g grated Gruyère + 40g sharp cheddar"),
  fatOnCrust: recipe.startsWith("Mayo the outsides"),
  cheeseToEdges: recipe.includes("fill edge to edge with"),
  lowAndSlow: recipe.includes("covered on low 4 minutes a side"),
  trickLast: recipe.endsWith("fold it over the crust."),
};
const failed = Object.entries(checks).filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length > 0) throw new Error(`grilled cheese line failed: ${failed.join(", ")}`);

const out = process.env.ENTRY_OUT
  ?? join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.txt");
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, recipe + "\n", "utf8");
console.log(recipe, recipe.length);
