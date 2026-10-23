#!/usr/bin/env node
// Next.js client internals (next/image, next/link, etc.) read process.env.__NEXT_*
// assuming webpack's DefinePlugin already substituted them at Next's own build
// time. esbuild doesn't do that, so the bare `process` global must exist in the
// browser or the shared IIFE throws before any component attaches to window.
// Run after every package-build.mjs / resync.mjs (idempotent) — also re-stamps
// _ds_sync.json's bundleSha12 since this patch changes the bundle after the
// build script already computed/wrote that anchor.
import { createHash } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';

const bundlePath = process.argv[2] ?? './ds-bundle/_ds_bundle.js';
const src = readFileSync(bundlePath, 'utf8');
const nl = src.indexOf('\n');
const shim = 'if(typeof window!=="undefined"&&!window.process){window.process={env:{}};}\n';
const patched = src.slice(nl + 1, nl + 1 + shim.length) === shim
  ? src
  : src.slice(0, nl + 1) + shim + src.slice(nl + 1);
if (patched !== src) writeFileSync(bundlePath, patched);
console.error(patched === src
  ? '  postbuild: process shim already present — skipped'
  : '  postbuild: process shim inserted into ' + bundlePath);

const syncPath = join(dirname(bundlePath), '_ds_sync.json');
const sync = JSON.parse(readFileSync(syncPath, 'utf8'));
const liveSha = createHash('sha256').update(patched).digest('hex').slice(0, 12);
if (sync.bundleSha12 !== liveSha) {
  sync.bundleSha12 = liveSha;
  writeFileSync(syncPath, JSON.stringify(sync, null, 2));
  console.error('  postbuild: re-stamped _ds_sync.json bundleSha12 → ' + liveSha);
}
