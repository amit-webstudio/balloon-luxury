import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, renameSync } from "node:fs";
import { dirname, join } from "node:path";
import { canShowBlogImage } from "../src/lib/blogImages.mjs";

// Next copies public/ verbatim. Exclude identical service-card copies too.
const digest = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const heldHashes = new Set(
  readdirSync("public/images/blog")
    .filter((name) => !canShowBlogImage("/images/blog/" + name))
    .map((name) => digest(join("public/images/blog", name))),
);
const held = readdirSync("out", { recursive: true }).filter(
  (path) => /\.(webp|png|jpe?g|avif)$/i.test(path) && heldHashes.has(digest(join("out", path))),
);
if (held.length) {
  const destination = mkdtempSync(".next/withheld-blog-");
  for (const file of held) {
    const target = join(destination, file);
    mkdirSync(dirname(target), { recursive: true });
    renameSync(join("out", file), target);
  }
}
console.log("Photo files withheld from export:", held.length);
