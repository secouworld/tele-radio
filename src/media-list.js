(function (root, factory) {
  const mediaList = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = mediaList;
  } else {
    root.MediaList = mediaList;
  }
})(typeof globalThis === "undefined" ? this : globalThis, function () {
  "use strict";

  const TYPES = new Set(["Télévision", "Radio", "Podcast"]);
  const STATUSES = new Set(["À consulter", "En cours", "Terminé"]);

  function normalizeItem(item) {
    const normalized = {
      type: String(item.type || "").trim(),
      title: String(item.title || "").trim(),
      status: String(item.status || "À consulter").trim(),
      source: String(item.source || "").trim(),
      notes: String(item.notes || "").trim(),
    };

    if (!TYPES.has(normalized.type)) {
      throw new Error("Choisissez Télévision, Radio ou Podcast.");
    }
    if (!normalized.title) {
      throw new Error("Le titre est obligatoire.");
    }
    if (!STATUSES.has(normalized.status)) {
      throw new Error("Choisissez un statut valide.");
    }
    if (normalized.source) {
      let url;
      try {
        url = new URL(normalized.source);
      } catch {
        throw new Error("Le lien source doit être une adresse HTTPS valide.");
      }
      if (url.protocol !== "https:" || !url.hostname) {
        throw new Error("Le lien source doit utiliser HTTPS.");
      }
      normalized.source = url.href;
    }
    return normalized;
  }

  function searchItems(items, query) {
    const fold = (value) =>
      String(value || "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLocaleLowerCase("fr");
    const needle = fold(query).trim();
    return items.filter((item) =>
      [item.title, item.type, item.status, item.source, item.notes]
        .some((value) => fold(value).includes(needle)),
    );
  }

  function safeCsvValue(value) {
    const text = String(value ?? "");
    const safeText = /^\s*[=+\-@]/.test(text) ? `'${text}` : text;
    return `"${safeText.replace(/"/g, '""')}"`;
  }

  function toCsv(items) {
    const rows = [
      ["Type", "Titre", "Statut", "Lien source", "Notes"],
      ...items.map((item) => [item.type, item.title, item.status, item.source, item.notes]),
    ];
    return `\uFEFF${rows.map((row) => row.map(safeCsvValue).join(",")).join("\r\n")}\r\n`;
  }

  return { normalizeItem, searchItems, toCsv };
});
