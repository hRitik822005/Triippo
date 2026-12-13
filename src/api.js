// Put your deployed backend address here, without a slash at the end
export const API_URL = 'https://wanderlust-mag7.onrender.com';

export async function api(path, body, method = body ? 'POST' : 'GET') {
  const res = await fetch(`${API_URL}/api${path}`, {
    method,
    credentials: 'include',
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  const data = await res.json().catch(() => null);
  if (!res.ok || !data) throw new Error(data?.message || 'Could not reach the server');
  return data;
}

// Used for photo uploads
export function upload(path, form, method) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open(method, `${API_URL}/api${path}`);
    xhr.onload = () => {
      let data = null;
      try { data = JSON.parse(xhr.responseText); } catch {}
      if (xhr.status === 200 && data) resolve(data);
      else reject(new Error(data?.message || 'Upload failed'));
    };
    xhr.onerror = () => reject(new Error('Could not reach the server'));
    xhr.send(form);
  });
}