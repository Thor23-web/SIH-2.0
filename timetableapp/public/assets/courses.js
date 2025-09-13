import { api } from './api.js';

const valOrNull = (v) => { if (v === undefined || v === null) return null; const s = String(v).trim(); return s.length ? s : null; };
const toNumberOrNull = (v) => { const n = Number(String(v ?? '').trim()); return Number.isFinite(n) ? n : null; };

export async function fetchCourses(filters = {}) {
  const params = new URLSearchParams();
  if (filters.program && filters.program !== 'All') params.set('program', filters.program);
  if (filters.semester && filters.semester !== 'All') params.set('semester', filters.semester);
  if (filters.faculty && filters.faculty !== 'All') params.set('faculty', filters.faculty);
  const data = await api.get('/courses' + (params.toString() ? `?${params.toString()}` : ''));
  const tbody = document.getElementById('coursesTableBody');
  if (!tbody) return;
  tbody.innerHTML = '';
  (data || []).forEach((course) => {
    const tr = document.createElement('tr');
    tr.className = 'hover:bg-secondary-50';
    tr.innerHTML = `<td>${course.code}</td><td>${course.name}</td><td>${course.program}/${course.semester}</td>
    <td>${course.periodsPerWeek}</td><td>${course.meetingLengthMin}</td><td>${course.type}</td>
    <td><!-- batches --></td><td><!-- faculty --></td>
    <td><button data-id="edit" data-course="${course._id}">Edit</button>
        <button data-id="delete" data-course="${course._id}">Delete</button></td>`;
    tbody.appendChild(tr);
  });
}

export async function handleAddCourse(form) {
  const fd = new FormData(form);
  const payload = {
    code: valOrNull(fd.get('code')),
    name: valOrNull(fd.get('name')),
    program: valOrNull(fd.get('program')),
    semester: valOrNull(fd.get('semester')),
    periodsPerWeek: toNumberOrNull(fd.get('periodsPerWeek')),
    meetingLengthMin: toNumberOrNull(fd.get('meetingLengthMin')),
    type: valOrNull(fd.get('type')) || 'lecture'
  };
  await api.post('/courses', payload);
  await fetchCourses({});
}

export async function handleImportCSV(file) {
  const resp = await api.upload('/courses/import', file, 'file');
  alert(`Imported ${resp.inserted} courses`);
  await fetchCourses({});
}
