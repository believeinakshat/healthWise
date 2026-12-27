// Builds HealthWise as plain files and copies them into another website's folder:
//   npm run export -- ../Portfolio/public/healthwise
import { execSync } from "node:child_process";
import { cpSync, existsSync, readdirSync, rmSync } from "node:fs";
import { basename, resolve } from "node:path";

const target = process.argv[2] && resolve(process.argv[2]);
if (!target) throw new Error("Say where to put it, for example ../Portfolio/public/healthwise");
// Only ever replace an earlier copy of HealthWise, never some other folder.
if (existsSync(target) && readdirSync(target).length && !existsSync(resolve(target, "_next"))) {
  throw new Error(`${target} holds something else, so nothing was changed`);
}

execSync("npx next build", { stdio: "inherit", env: { ...process.env, HEALTHWISE_PATH: `/${basename(target)}` } });
rmSync(target, { recursive: true, force: true });
// Only index.html and what it loads. The rest is for sites that Next.js serves itself.
const unused = (name) => name.endsWith(".txt") || name.startsWith("_not-found") || name === "404.html";
cpSync("out", target, { recursive: true, filter: (from) => !unused(basename(from)) });
console.log(`Copied to ${target}`);
