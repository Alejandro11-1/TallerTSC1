import { series } from "./data.js";
const tbody = document.getElementById("series-tbody");
const avgCell = document.getElementById("seasons-average");
const detailDiv = document.getElementById("series-detail");
function renderSeries(list) {
    if (!tbody)
        return;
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
    const links = document.querySelectorAll(".series-link");
    links.forEach((a) => {
        a.addEventListener("click", (ev) => {
            ev.preventDefault();
            const id = Number(ev.currentTarget.dataset.id);
            const selected = series.find((x) => x.id === id);
            if (selected) {
                renderDetail(selected);
                highlightRow(id);
            }
        });
    });
}
function highlightRow(id) {
    // Quitar highlight previo
    const rows = tbody === null || tbody === void 0 ? void 0 : tbody.querySelectorAll("tr");
    rows === null || rows === void 0 ? void 0 : rows.forEach((r) => r.classList.remove("table-active"));
    // Poner highlight a la fila cuyo primer <td> tiene el id
    const match = Array.from(rows !== null && rows !== void 0 ? rows : []).find((tr) => {
        var _a;
        const firstCell = tr.querySelector("td");
        return ((_a = firstCell === null || firstCell === void 0 ? void 0 : firstCell.textContent) === null || _a === void 0 ? void 0 : _a.trim()) === String(id);
    });
    match === null || match === void 0 ? void 0 : match.classList.add("table-active");
}
function getAverageSeasons(list) {
    if (list.length === 0)
        return 0;
    const total = list.reduce((acc, s) => acc + s.seasons, 0);
    return Number((total / list.length).toFixed(2));
}
function renderAverage(list) {
    if (!avgCell)
        return;
    const avg = getAverageSeasons(list);
    avgCell.textContent = `Seasons average: ${avg}`;
}
function renderDetail(s) {
    if (!detailDiv)
        return;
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
