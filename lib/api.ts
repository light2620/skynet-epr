import { mockSession } from "./session";

export async function apiFetch(
  url: string,
  options: RequestInit = {}
) {
  const res = await fetch(url, {
    ...options,
    headers: {
      "Content-Type": "application/json",
      "x-user-id": mockSession.userId,
      "x-user-role": mockSession.role,
      ...(options.headers || {}),
    },
  });

  if (!res.ok) {
    console.error("API Error:", await res.text());
    throw new Error("API Error");
   
  }

  return res.json();
}
