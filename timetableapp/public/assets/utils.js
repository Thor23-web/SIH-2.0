import { api } from './api.js';

export async function loadFacultyTimetable(faculty_id) {
  const data = await api.get('/timetable?faculty=' + encodeURIComponent(faculty_id));
  const table = document.getElementById('faculty-timetable');
  if (!table) return;
  table.innerHTML = data.map(item => `<tr>
    <td>${item.day}</td><td>${item.course?.name||''}</td><td>${item.room?.name||''}</td>
    <td>${item.timeslot?.start||''}-${item.timeslot?.end||''}</td>
  </tr>`).join('');
}
