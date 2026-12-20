// CVE titles look like "Product <= 1.0.3 - Authenticated (Administrator+) SQL Injection".
// Split them so the vulnerability reads first and the product sits underneath.
export function splitCveTitle(title: string): {
  vuln: string;
  product: string;
} {
  const i = title.indexOf(" - ");
  if (i === -1) return { vuln: title, product: "" };
  return { product: title.slice(0, i).trim(), vuln: title.slice(i + 3).trim() };
}

// Short class label readers (and search) expect, e.g. "XSS" for Cross-Site Scripting.
export function vulnClass(title: string): string | undefined {
  const t = title.toLowerCase();
  const xss =
    t.includes("cross-site scripting") || t.includes("cross site scripting");
  if (t.includes("cross-site request forgery")) return xss ? "CSRF → XSS" : "CSRF";
  if (xss) return "XSS";
  if (t.includes("sql injection")) return "SQLi";
  if (t.includes("server-side request forgery")) return "SSRF";
  if (t.includes("remote code execution")) return "RCE";
  return undefined;
}

// Human-readable CVSS 3.x base metrics, e.g. "AV:N" -> ["Attack vector", "Network"].
const METRICS: Record<string, [string, Record<string, string>]> = {
  AV: ["Attack vector", { N: "Network", A: "Adjacent", L: "Local", P: "Physical" }],
  AC: ["Complexity", { L: "Low", H: "High" }],
  PR: ["Privileges", { N: "None", L: "Low", H: "High" }],
  UI: ["User interaction", { N: "None", R: "Required" }],
  S: ["Scope", { U: "Unchanged", C: "Changed" }],
  C: ["Confidentiality", { N: "None", L: "Low", H: "High" }],
  I: ["Integrity", { N: "None", L: "Low", H: "High" }],
  A: ["Availability", { N: "None", L: "Low", H: "High" }],
};
// How much each metric value helps an attacker: "high" means worst case for the defender.
const RISK: Record<string, Record<string, "high" | "med" | "low">> = {
  AV: { N: "high", A: "med", L: "low", P: "low" },
  AC: { L: "high", H: "low" },
  PR: { N: "high", L: "med", H: "low" },
  UI: { N: "high", R: "low" },
  S: { C: "high", U: "low" },
  C: { H: "high", L: "med", N: "low" },
  I: { H: "high", L: "med", N: "low" },
  A: { H: "high", L: "med", N: "low" },
};
export function explainVector(
  vector?: string
): { key: string; label: string; value: string; risk: "high" | "med" | "low" }[] {
  if (!vector) return [];
  return vector
    .split("/")
    .slice(1)
    .map(part => part.split(":"))
    .filter(([k]) => METRICS[k])
    .map(([k, v]) => ({
      key: k,
      label: METRICS[k][0],
      value: METRICS[k][1][v] ?? v,
      risk: RISK[k]?.[v] ?? "low",
    }));
}

// Key only used for documentation / aria; colour classes live in the CVE pages.
export function severityKey(severity: string): string | undefined {
  return { Critical: "critical", High: "high", Medium: "medium", Low: "low" }[
    severity
  ];
}

// Tailwind text colours for each severity, readable on both light and dark grounds.
export function severityClass(severity: string): string {
  switch (severity) {
    case "Critical":
      return "text-red-700 dark:text-red-400";
    case "High":
      return "text-orange-700 dark:text-orange-400";
    case "Medium":
      return "text-amber-700 dark:text-amber-400";
    case "Low":
      return "text-green-700 dark:text-green-400";
    default:
      return "text-muted-foreground";
  }
}

export function severityDotClass(severity: string): string {
  switch (severity) {
    case "Critical":
      return "bg-red-600 dark:bg-red-400";
    case "High":
      return "bg-orange-600 dark:bg-orange-400";
    case "Medium":
      return "bg-amber-600 dark:bg-amber-400";
    case "Low":
      return "bg-green-600 dark:bg-green-400";
    default:
      return "bg-muted-foreground";
  }
}
