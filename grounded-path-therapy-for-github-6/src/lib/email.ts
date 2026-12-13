const MAX_EMAIL_LENGTH = 254;

/**
 * Length-first, linear-time email shape check (no backtracking regex).
 */
export function normalizeEmail(raw: unknown): string | null {
  const email = String(raw ?? "")
    .trim()
    .toLowerCase();

  if (!email || email.length > MAX_EMAIL_LENGTH) {
    return null;
  }

  const at = email.indexOf("@");
  if (at <= 0 || at !== email.lastIndexOf("@")) {
    return null;
  }

  const local = email.slice(0, at);
  const domain = email.slice(at + 1);

  if (!local || !domain || local.length > 64) {
    return null;
  }

  if (local.includes(" ") || domain.includes(" ") || domain.startsWith(".") || domain.endsWith(".")) {
    return null;
  }

  const labels = domain.split(".");
  if (labels.length < 2) {
    return null;
  }

  for (const label of labels) {
    if (!label || label.length > 63) {
      return null;
    }
    for (let i = 0; i < label.length; i += 1) {
      const code = label.charCodeAt(i);
      const isAlpha =
        (code >= 97 && code <= 122) || (code >= 65 && code <= 90);
      const isDigit = code >= 48 && code <= 57;
      const isHyphen = code === 45;
      if (!isAlpha && !isDigit && !isHyphen) {
        return null;
      }
    }
    if (label.startsWith("-") || label.endsWith("-")) {
      return null;
    }
  }

  return email;
}
