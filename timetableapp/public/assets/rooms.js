// In rooms.js (keep your existing code)
import { api } from './api.js';

export async function addRoom(name, capacity) {
  await api.post('/rooms', { name, capacity: Number(capacity) });
  alert('Room added!');
}

export async function fetchRooms() {
  const data = await api.get('/rooms');
  const table = document.getElementById('rooms-table');
  if (!table) return;
  table.innerHTML = data.map(r => `
    <tr><td>${r.name}</td><td>${r.capacity ?? 0}</td></tr>
  `).join('');
}

// Expose to window ONLY if using inline onclick/onsubmit in HTML
window.addRoom = addRoom;
window.fetchRooms = fetchRooms;
