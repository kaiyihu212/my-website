import { readFileSync, writeFileSync } from "node:fs";
const brand = JSON.parse(
  readFileSync(new URL("../lib/brand.json", import.meta.url), "utf8"),
);
const esc = (v) =>
  String(v).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&apos;",
      })[c],
  );
const mark = `<g fill="none" stroke="currentColor" stroke-width="1.1"><circle cx="100" cy="100" r="73"/><path d="M100 15V94M100 106V188" stroke-linecap="round"/></g><circle cx="100" cy="4" r="2.6" fill="currentColor"/><circle cx="100" cy="199" r="2.6" fill="currentColor"/><path d="M110 54a47 47 0 1 0 13 79A44 44 0 0 1 110 54Z" fill="currentColor"/><path d="M130 82Q130 97 145 97Q130 97 130 112Q130 97 115 97Q130 97 130 82Z" fill="currentColor"/><path d="m100 97 3 3-3 3-3-3Z" fill="currentColor"/>`;
const svg = (view, content, color) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${view}" style="color:${color}">${content}</svg>`;
for (const dark of [false, true]) {
  const suffix = dark ? "-dark" : "",
    color = dark ? "#e8dcc7" : "#a58a63";
  const icon = svg("0 0 200 205", mark, color);
  writeFileSync(
    new URL(`../public/logos/icon${suffix}.svg`, import.meta.url),
    icon,
  );
  const primary =
    mark +
    `<text x="100" y="251" text-anchor="middle" font-family="'Noto Serif SC','Songti SC',serif" font-size="34" letter-spacing="9" fill="currentColor">${esc(brand.chineseName)}</text><text x="100" y="282" text-anchor="middle" font-family="Georgia,serif" font-size="14" letter-spacing="5" fill="currentColor">${esc(brand.name)}</text>`;
  writeFileSync(
    new URL(`../public/logos/primary${suffix}.svg`, import.meta.url),
    svg("0 0 200 305", primary, color),
  );
  const horizontal = `<g transform="scale(.5)">${mark}</g><text x="125" y="51" font-family="'Noto Serif SC','Songti SC',serif" font-size="32" letter-spacing="9" fill="currentColor">${esc(brand.chineseName)}</text><text x="125" y="78" font-family="Georgia,serif" font-size="12" letter-spacing="4" fill="currentColor">${esc(brand.name)}</text>`;
  writeFileSync(
    new URL(`../public/logos/horizontal${suffix}.svg`, import.meta.url),
    svg("0 0 300 105", horizontal, color),
  );
  if (!dark)
    writeFileSync(new URL("../public/favicon.svg", import.meta.url), icon);
}
