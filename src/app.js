"use strict";

const form = document.querySelector("#media-form");
const search = document.querySelector("#search");
const list = document.querySelector("#media-list");
const statusMessage = document.querySelector("#status");
const exportButton = document.querySelector("#export-csv");
const items = [];

function renderItems() {
  list.replaceChildren();
  const visible = MediaList.searchItems(items, search.value);
  exportButton.disabled = items.length === 0;

  if (!visible.length) {
    const empty = document.createElement("li");
    empty.className = "empty-state";
    empty.textContent = items.length
      ? "Aucun élément ne correspond à la recherche."
      : "Votre liste est vide. Ajoutez un programme, une émission ou un podcast.";
    list.append(empty);
    return;
  }

  visible.forEach((item) => {
    const row = document.createElement("li");
    row.className = "media-item";
    const details = document.createElement("div");
    const heading = document.createElement("h3");
    heading.textContent = item.title;
    const metadata = document.createElement("p");
    metadata.textContent = `${item.type} · ${item.status}`;
    details.append(heading, metadata);
    if (item.source) {
      const link = document.createElement("a");
      link.href = item.source;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = "Ouvrir la source";
      details.append(link);
    }
    if (item.notes) {
      const notes = document.createElement("p");
      notes.textContent = item.notes;
      details.append(notes);
    }

    const actions = document.createElement("div");
    actions.className = "actions";
    const state = document.createElement("select");
    state.setAttribute("aria-label", `Statut de ${item.title}`);
    for (const value of ["À consulter", "En cours", "Terminé"]) {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value;
      option.selected = item.status === value;
      state.append(option);
    }
    state.addEventListener("change", () => {
      item.status = state.value;
      statusMessage.textContent = "Statut mis à jour.";
      renderItems();
    });

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "remove-button";
    remove.textContent = "Retirer";
    remove.setAttribute("aria-label", `Retirer ${item.title}`);
    remove.addEventListener("click", () => {
      items.splice(items.indexOf(item), 1);
      statusMessage.textContent = "Élément retiré.";
      renderItems();
    });
    actions.append(state, remove);
    row.append(details, actions);
    list.append(row);
  });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  statusMessage.textContent = "";
  const data = new FormData(form);
  try {
    items.unshift(
      MediaList.normalizeItem({
        type: data.get("type"),
        title: data.get("title"),
        status: data.get("status"),
        source: data.get("source"),
        notes: data.get("notes"),
      }),
    );
    form.reset();
    statusMessage.textContent = "Élément ajouté à la liste temporaire.";
    renderItems();
  } catch (error) {
    statusMessage.textContent = error.message;
  }
});

search.addEventListener("input", renderItems);
exportButton.addEventListener("click", () => {
  const url = URL.createObjectURL(
    new Blob([MediaList.toCsv(items)], { type: "text/csv;charset=utf-8" }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = "ma-liste-tele-radio.csv";
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  statusMessage.textContent = "Export CSV préparé sur cet appareil.";
});

renderItems();
