#!/usr/bin/env node
/**
 * Windows deploy fix (no-op on Linux/macOS).
 *
 * Next.js standalone output-tracing copies pnpm's `node_modules` into
 * `.next/standalone`, preserving pnpm's reparse points (directory junctions)
 * under `node_modules/.pnpm/**`. The OpenNext Cloudflare bundling step
 * (esbuild) cannot read directories through Windows reparse points, which
 * fails with:
 *
 *   X [ERROR] Cannot read directory ".open-next/server-functions/default/
 *       node_modules/.pnpm/next@…/node_modules/react": Access is denied.
 *
 * This script walks the standalone tree and replaces every reparse point
 * with a real directory (or file), dereferencing nested junctions as it
 * copies. Dangling junctions (target not present in the traced tree) are
 * dropped. Run it AFTER `next build` and BEFORE the OpenNext bundle step:
 *
 *   next build --no-lint && node scripts/flatten-reparse-points.mjs
 *
 * Usage: node scripts/flatten-reparse-points.mjs [rootDir]
 *        (default rootDir = .next/standalone, relative to cwd)
 */
import fs from 'node:fs';
import path from 'node:path';

const rootDir = path.resolve(process.cwd(), process.argv[2] ?? '.next/standalone');

if (!fs.existsSync(rootDir)) {
  console.log(`[flatten-reparse-points] ${rootDir} not found; nothing to do.`);
  process.exit(0);
}

let materialized = 0;
let dropped = 0;

function isReparse(p) {
  try {
    return fs.lstatSync(p).isSymbolicLink();
  } catch {
    return false;
  }
}

/** Resolve a reparse point's target to an absolute path (null if unreadable). */
function resolveTarget(linkPath) {
  let target;
  try {
    target = fs.readlinkSync(linkPath);
  } catch {
    return null;
  }
  const resolved = path.resolve(path.dirname(linkPath), target);
  return fs.existsSync(resolved) ? resolved : null;
}

/**
 * Copy `src` (guaranteed real at the top level) to `dest`, dereferencing
 * any reparse points found inside so no junctions survive the copy.
 */
function copyReal(src, dest) {
  const st = fs.statSync(src);
  if (st.isDirectory()) {
    fs.mkdirSync(dest, { recursive: true });
    for (const entry of fs.readdirSync(src)) {
      const s = path.join(src, entry);
      const d = path.join(dest, entry);
      const lstat = fs.lstatSync(s);
      if (lstat.isSymbolicLink()) {
        const target = resolveTarget(s);
        if (target) {
          fs.mkdirSync(d, { recursive: true });
          copyReal(target, d);
          materialized++;
        } else {
          // Dangling junction: the traced tree has no package for this link.
          dropped++;
          console.warn(
            `[flatten-reparse-points] dropping dangling link ${path.relative(process.cwd(), s)}`,
          );
        }
      } else if (lstat.isDirectory()) {
        copyReal(s, d);
      } else {
        fs.copyFileSync(s, d);
      }
    }
  } else {
    fs.copyFileSync(src, dest);
  }
}

/** Remove a reparse point without touching its target. */
function removeReparse(p) {
  try {
    fs.rmdirSync(p); // directory junction: removes only the link
  } catch {
    fs.rmSync(p, { force: true }); // file reparse point
  }
}

function walk(dir) {
  let entries;
  try {
    entries = fs.readdirSync(dir);
  } catch {
    return;
  }
  for (const entry of entries) {
    const p = path.join(dir, entry);
    let lstat;
    try {
      lstat = fs.lstatSync(p);
    } catch {
      continue;
    }
    if (lstat.isSymbolicLink()) {
      const target = resolveTarget(p);
      if (target) {
        removeReparse(p);
        copyReal(target, p);
        materialized++;
      } else {
        removeReparse(p);
        dropped++;
        console.warn(
          `[flatten-reparse-points] dropping dangling link ${path.relative(process.cwd(), p)}`,
        );
      }
    } else if (lstat.isDirectory()) {
      walk(p);
    }
  }
}

walk(rootDir);
console.log(
  `[flatten-reparse-points] ${path.relative(process.cwd(), rootDir) || '.'}: ` +
    `materialized ${materialized} reparse point(s), dropped ${dropped} dangling link(s).`,
);
