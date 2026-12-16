const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

export async function logEnquiryToServer(payload) {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const response = await fetch(`${API_BASE}/enquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!response.ok) return null;
    return await response.json();
  } catch {
    // Non-blocking: WhatsApp enquiry continues smoothly even if backend isn't running
    return null;
  }
}
