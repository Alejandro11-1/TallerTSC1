import { series } from "./data.js";
import { Serie } from "./serie.js";

const tbody: HTMLElement | null = document.getElementById("series-tbody");
const avgCell: HTMLElement | null = document.getElementById("seasons-average");

function renderSeries(list: Serie[]): void {
  if (!tbody) return;
  tbody.innerHTML = "";

  list.forEach((s) => {
    const tr = document.createElement("tr");
    tr.innerHTML = `
      <td>${s.id}</td>
      <td>${s.name}</td>
      <td>${s.channel}</td>
      <td>${s.seasons}</td>
    `;
    tbody.appendChild(tr);
  });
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

renderSeries(series);
renderAverage(series);
