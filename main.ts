// One Image: A Friendly Robot Trying to Bake Bread
// Entry program: writes the finished 1024x1024 picture to /output/entry.png.
// The artwork (entry.png, committed beside this file) shows a tiny, earnest
// kitchen robot dusted in flour, chef hat slipped sideways, a flour handprint
// on its cheek, standing on tiptoe and proudly hoisting a hilariously
// lopsided sourdough loaf overhead like a trophy it has not noticed is tipping.
import { copyFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const candidates = [join(here, "entry.png"), join(process.cwd(), "entry.png")];
const source = candidates.find((p) => existsSync(p));
if (!source) {
  console.error("entry.png not found beside main.ts");
  process.exit(1);
}
const OUTPUT_DIR = "/output";
const OUTPUT_FILE = join(OUTPUT_DIR, "entry.png");
mkdirSync(OUTPUT_DIR, { recursive: true });
copyFileSync(source, OUTPUT_FILE);
console.log(`wrote ${OUTPUT_FILE} from ${source}`);
