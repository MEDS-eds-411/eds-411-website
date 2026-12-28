// =============================================================
//  WINTER DEADLINES TABLE BUILDER
//  The deadline rows live in _winter_deadlines_tables.qmd
//  (WINTER_MASTER), with dates pulled from _variables.yml.
//  No need to edit this file to update deadlines.
// =============================================================

const MONTHS = ["January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December"];

// "Friday 2/5" -> "February 5<br>(Friday)"
function formatWinterDate(value) {
  const match = String(value).trim().match(/^(\w+)\s+(\d{1,2})\/(\d{1,2})$/);
  if (!match) return value;
  const [, weekday, month, day] = match;
  return `${MONTHS[Number(month) - 1]} ${Number(day)}<br>(${weekday})`;
}

// task can be a string or a list of strings (shown as bullet points)
function formatWinterTask(task) {
  if (Array.isArray(task)) {
    return `<ul>${task.map(t => `<li>${t}</li>`).join("")}</ul>`;
  }
  return task;
}

// filter: a function (row => true/false) or a tag name
function buildWinterTable(filter, targetId) {
  const els = document.querySelectorAll(`[id="${targetId}"]`);
  if (!els.length) return;

  const rows = (typeof filter === "function")
    ? WINTER_MASTER.filter(filter)
    : WINTER_MASTER.filter(r => r.tags.includes(filter));

  const tbody = rows.map(r => `
    <tr class="row-${r.color}">
      <td>Week ${r.week}</td>
      <td>${formatWinterDate(r.date)}</td>
      <td>${formatWinterTask(r.task)}${r.note ? `<p class="note-italic">${r.note}</p>` : ""}</td>
    </tr>`).join("");

  const year = (typeof COURSE_YEAR !== "undefined") ? COURSE_YEAR : "";
  const tableHTML = `
    <table class="deadlines-table">
      <thead><tr>
        <th>Winter Quarter ${year}</th>
        <th>Due Date</th>
        <th></th>
      </tr></thead>
      <tbody>${tbody}</tbody>
    </table>`;

  els.forEach(el => { el.innerHTML = tableHTML; });
}
