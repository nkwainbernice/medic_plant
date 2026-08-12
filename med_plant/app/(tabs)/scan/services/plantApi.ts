const DEFAULT_API = 'http://192.168.100.91';
const FALLBACK_API = 'http://localhost:8000';

async function postIdentify(baseUrl: string, formData: FormData) {
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 15000);

  try {
    const res = await fetch(`${baseUrl}/identify`, {
      method: 'POST',
      body: formData,
      signal: controller.signal,
    });

    return res;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function identifyPlant(uri: string, apiUrl?: string) {
  const formData = new FormData();

  formData.append('image', {
    uri,
    name: 'plant.jpg',
    type: 'image/jpeg',
  } as any);

  const candidates = [apiUrl || DEFAULT_API, FALLBACK_API];
  let lastError: any = null;

  for (const base of candidates) {
    try {
      const response = await postIdentify(base, formData);

      if (!response.ok) {
        const text = await response.text().catch(() => null);
        throw new Error(text || `Server error: ${response.status}`);
      }

      return response.json();
    } catch (err) {
      // collect and continue to next candidate
      lastError = err;
      console.warn(`identifyPlant failed for ${base}:`, err?.message || err);
    }
  }

  throw new Error(
    `All API endpoints failed. Last error: ${lastError?.message || lastError}`,
  );
}