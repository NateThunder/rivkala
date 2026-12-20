export type ApiEnvelope<T> = { data?: T; error?: string };

export async function api<T>(url: string, init?: RequestInit) {
  const headers = new Headers(init?.headers);
  if (typeof init?.body === "string" && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  const response = await fetch(url, { ...init, headers });
  const payload = await response.json().catch(() => null) as ApiEnvelope<T> | null;
  if (!response.ok) throw new Error(payload?.error || "Request failed");
  return payload?.data as T;
}
