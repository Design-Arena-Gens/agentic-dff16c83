type PublishPayload = {
  text: string;
  imageUrl?: string;
  profileId: string;
  now?: boolean;
};

export async function publishToBuffer({ text, imageUrl, profileId, now = true }: PublishPayload) {
  const accessToken = process.env.BUFFER_ACCESS_TOKEN;
  if (!accessToken) {
    return { ok: false, skipped: true, reason: 'Missing BUFFER_ACCESS_TOKEN' };
  }

  const url = 'https://api.bufferapp.com/1/updates/create.json';

  const form = new URLSearchParams();
  form.append('text', text);
  form.append('profile_ids[]', profileId);
  if (imageUrl) {
    form.append('media[photo]', imageUrl);
  }
  if (now) form.append('now', 'true');

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${accessToken}`,
      'Content-Type': 'application/x-www-form-urlencoded'
    },
    body: form.toString()
  });

  if (!res.ok) {
    const errText = await safeText(res);
    return { ok: false, status: res.status, error: errText };
  }

  const data = await res.json();
  return { ok: true, data };
}

async function safeText(res: Response) {
  try { return await res.text(); } catch { return 'Unknown error'; }
}
