import { api } from './api.js';

async function loadStats() {
  const data = await api.get('/dashboard/stats');
  document.querySelector('#room-utilization').innerText = data.room_utilization + '%';
  document.querySelector('#pending-approvals').innerText = data.pending_approvals;
  document.querySelector('#generated-options').innerText = data.generated_options;
}

async function loadTimetables() {
  const rows = await api.get('/timetable');
  const tbody = document.querySelector('#timetable-body');
  if (!tbody) return;
  tbody.innerHTML = '';
  rows.forEach((row) => {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${row.course?.name||''}</td><td>${row.room?.name||''}</td><td>${row.day||''}</td>`;
    tbody.appendChild(tr);
  });
}

window.addEventListener('DOMContentLoaded', () => { loadStats(); loadTimetables(); });
