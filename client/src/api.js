const BASE_URL = import.meta.env.VITE_API_URL || "/api";

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error || `Request failed: ${res.status}`);
  }
  return res.json();
}

export const api = {
  getProfile: () => request("/profile"),
  getEducation: () => request("/education"),
  getExperience: () => request("/experience"),
  getProjects: () => request("/projects"),
  getSkills: () => request("/skills"),
  getHealth: () => request("/health"),
  postContact: (payload) =>
    request("/contact", { method: "POST", body: JSON.stringify(payload) }),
};