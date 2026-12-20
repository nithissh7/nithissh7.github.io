/** Frontmatter tags are slugs; this is how they read on the page. */
const TAG_LABELS: Record<string, string> = {
  bugbounty: "Bug bounty",
  cloudsecurity: "Cloud security",
  ctf: "CTF",
  cve: "CVE",
  devsecops: "DevSecOps",
  learning: "Learning",
  nodejs: "Node.js",
  php: "PHP",
  rce: "RCE",
  "reverse-engineering": "Reverse engineering",
  "supply-chain": "Supply chain",
  "vulnerability-research": "Vulnerability research",
  web: "Web",
  xss: "XSS",
};

export function tagLabel(tag: string): string {
  if (TAG_LABELS[tag]) return TAG_LABELS[tag];
  const words = tag.replace(/-/g, " ");
  return words.charAt(0).toUpperCase() + words.slice(1);
}
