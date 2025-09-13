const API_BASE = '/api';

async function http(method, url, body) {
const opts = {
method,
headers: { 'Content-Type': 'application/json' },
credentials: 'same-origin'
};

if (body) {
opts.body = JSON.stringify(body);
}

const res = await fetch(API_BASE + url, opts);

if (!res.ok) {
let msg = 'Request failed';
try {
const j = await res.json();
msg = j.error || JSON.stringify(j);
} catch {}
throw new Error(msg);
}

return res.json().catch(() => ({}));
}

export const api = {
get: (u) => http('GET', u),
post: (u, b) => http('POST', u, b),
put: (u, b) => http('PUT', u, b),
del: (u) => http('DELETE', u),
upload: async (u, file, field = 'file') => {
const fd = new FormData();
fd.append(field, file);

const res = await fetch(API_BASE + u, {
  method: 'POST',
  body: fd,
  credentials: 'same-origin'
});

if (!res.ok) {
  let msg = 'Upload failed';
  try {
    const j = await res.json();
    msg = j.error || JSON.stringify(j);
  } catch {}
  throw new Error(msg);
}

return res.json();
}
};