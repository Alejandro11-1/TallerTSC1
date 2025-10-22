import { series } from "./data.js";
import { Serie } from "./serie.js";

const tbody: HTMLElement | null = document.getElementById("series-tbody");
const avgCell: HTMLElement | null = document.getElementById("seasons-average");
const detailDiv: HTMLElement | null = document.getElementById("series-detail");

function renderSeries(list: Serie[]): void {
  if (!tbody) return;
  tbody.innerHTML = "";

  list.forEach((s) => {
    const tr = document.createElement("tr");

    // Nombre como link clickeable
    const nameLink = `<a href="#" class="series-link" data-id="${s.id}">${s.name}</a>`;

    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${nameLink}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;

    tbody.appendChild(tr);
  });

  // Listeners para cada link
  const links = document.querySelectorAll<HTMLAnchorElement>(".series-link");
  links.forEach((a) => {
    a.addEventListener("click", (ev) => {
      ev.preventDefault();
      const id = Number((ev.currentTarget as HTMLAnchorElement).dataset.id);
      const selected = series.find((x) => x.id === id);
      if (selected) {
        renderDetail(selected);
        highlightRow(id);
      }
    });
  });
}

function highlightRow(id: number): void {
  // Quitar highlight previo
  const rows = tbody?.querySelectorAll("tr");
  rows?.forEach((r) => r.classList.remove("table-active"));

  // Poner highlight a la fila cuyo primer <td> tiene el id
  const match = Array.from(rows ?? []).find((tr) => {
    const firstCell = tr.querySelector("td");
    return firstCell?.textContent?.trim() === String(id);
    });
  match?.classList.add("table-active");
}

function getAverageSeasons(list: Serie[]): number {
  if (list.length === 0) return 0;
  const total = list.reduce((acc, s) => acc + s.seasons, 0);
  return Number((total / list.length).toFixed(2));
}

function renderAverage(list: Serie[]): void {
  if (!avgCell) return;
  const avg = getAverageSeasons(list);
  avgCell.textContent = `Seasons average: ${avg}`;
}

function renderDetail(s: Serie): void {
  if (!detailDiv) return;
  detailDiv.innerHTML = `
    <div class="card">
      <img class="card-img-top"
        src="${s.image}"
        alt="${s.name}"
        referrerpolicy="no-referrer" />
      <div class="card-body">
        <h5 class="card-title">${s.name}</h5>
        <p class="card-text">${s.description}</p>
        <a href="${s.link}" target="_blank" rel="noopener noreferrer">${s.link}</a>
      </div>
    </div>
  `;
}

// Render inicial
renderSeries(series);
renderAverage(series);

