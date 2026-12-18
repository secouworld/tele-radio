"use strict";

const test = require("node:test");
const assert = require("node:assert/strict");
const { normalizeItem, searchItems, toCsv } = require("../src/media-list.js");

test("validates a media item and canonicalizes its HTTPS source", () => {
  assert.deepEqual(
    normalizeItem({
      type: "Podcast",
      title: "  Épisode 1 ",
      status: "À consulter",
      source: "https://example.org/episode",
      notes: "À écouter",
    }),
    {
      type: "Podcast",
      title: "Épisode 1",
      status: "À consulter",
      source: "https://example.org/episode",
      notes: "À écouter",
    },
  );
});

test("rejects unknown categories and non-HTTPS links", () => {
  assert.throws(() => normalizeItem({ type: "Films", title: "Titre" }), /Choisissez Télévision/);
  assert.throws(
    () => normalizeItem({ type: "Radio", title: "Titre", source: "javascript:alert(1)" }),
    /HTTPS/,
  );
});

test("searches titles and notes without accents or case sensitivity", () => {
  const items = [
    { type: "Podcast", title: "Émission du soir", notes: "Culture" },
    { type: "Radio", title: "Journal", notes: "Actualité" },
  ];
  assert.deepEqual(searchItems(items, "EMISSION"), [items[0]]);
  assert.deepEqual(searchItems(items, "actualite"), [items[1]]);
});

test("exports UTF-8 CSV and neutralizes spreadsheet formulas", () => {
  const csv = toCsv([
    { type: "Radio", title: '=HYPERLINK("x","y")', status: "À consulter", source: "", notes: "À écouter" },
  ]);
  assert.ok(csv.startsWith("\uFEFF"));
  assert.match(csv, /"'=HYPERLINK\(""x"",""y""\)"/);
  assert.match(csv, /"À écouter"/);
});
