import { api } from './api.js';

export async function addTimeslot(start, end) {
  await api.post('/timeslots', { start, end, activeDays: ['Mon','Tue','Wed','Thu','Fri'] });
  alert('Timeslot added!');
}

export async function fetchTimeslots() {
  const data = await api.get('/timeslots');
  const table = document.getElementById('timeslots-table');
  if (!table) return;
  table.innerHTML = data.map(slot => `<tr><td>${slot.start}-${slot.end}</td><td>${(slot.activeDays||[]).join(', ')}</td></tr>`).join('');
}
