// Browser-side helper shared by every form and quiz. Posts to app/api/lead.

export type LeadFields = {
  firstName: string;
  lastName?: string;
  email: string;
  phone?: string;
  message?: string;
  formName: string;
  /** Only the two quizzes whose live versions report a score send this. */
  score?: string;
};

export function checkLead({ firstName, email }: { firstName: string; email: string }): string | null {
  if (!firstName) return "Please enter your first name.";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return "Please enter a valid email address.";
  return null;
}

export async function postLead(fields: LeadFields): Promise<{ ok: boolean; error?: string }> {
  try {
    // Trailing slash matters: trailingSlash:true would 308-redirect "/api/lead".
    const res = await fetch("/api/lead/", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(fields),
    });
    const json = await res.json();
    return res.ok && json.ok ? { ok: true } : { ok: false, error: json.error };
  } catch {
    return { ok: false, error: "Network error. Please call us." };
  }
}
