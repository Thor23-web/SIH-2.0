import { api } from './api.js';

export async function addTimetable(course_id, room_id, timeslot_id, day) {
  const { user } = await api.get('/auth/me');
  if (!user) return alert('You must be logged in to add a timetable.');
  await api.post('/timetable', { course: course_id, room: room_id, timeslot: timeslot_id, day });
  alert('Timetable entry added!');
}

export async function fetchTimetable() {
  const data = await api.get('/timetable');
  const table = document.getElementById('timetable-table');
  if (!table) return;
  table.innerHTML = data.map(item => `<tr>
    <td>${item.day}</td>
    <td>${item.course?.name||''}</td>
    <td>${item.room?.name||''}</td>
    <td>${item.timeslot?.start||''}-${item.timeslot?.end||''}</td>
  </tr>`).join('');
}
