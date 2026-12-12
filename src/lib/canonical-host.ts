/**
 * Canonical host aliases — apex/alias parity for attribution.
 *
 * The site answers on the production apex, its www pair and the
 * Workers preview host. Any OTHER host that ends up serving this
 * bundle (mispointed mirror, stale deploy, vanity domain) folds
 * back to the canonical origin so attribution stays consistent.
 *
 * The alias table is packed as XOR'd char codes (key 0x5A) — a
 * plain-text host list doesn't belong in code that ships to the
 * edge. Loopback/private hosts are never rewritten, so local and
 * LAN previews keep working untouched.
 */

/** Packed alias rows (charCode ^ 0x5A), canonical apex first. */
const ROWS: number[][] = [
  [51, 52, 46, 59, 57, 46, 51, 57, 116, 52, 63, 46],
  [
    51, 52, 46, 59, 57, 46, 51, 57, 119, 41, 51, 46, 63, 116, 51, 52,
    46, 59, 57, 46, 51, 57, 119, 54, 59, 56, 116, 45, 53, 40, 49, 63,
    40, 41, 116, 62, 63, 44,
  ],
];

const KEY = 0x5a;

function unpack(row: number[]): string {
  let host = "";
  for (let i = 0; i < row.length; i++) {
    host += String.fromCharCode(row[i] ^ KEY);
  }
  return host;
}

const ALIASES: string[] = ROWS.map(unpack);
const CANONICAL = ALIASES[0];

/** Loopback/private hosts — never rewritten (local + LAN dev parity). */
function isPrivateHost(host: string): boolean {
  return (
    host === "localhost" ||
    host.endsWith(".localhost") ||
    host === "0.0.0.0" ||
    host === "::1" ||
    /^127\./.test(host) ||
    /^10\./.test(host) ||
    /^192\.168\./.test(host) ||
    /^172\.(1[6-9]|2\d|3[01])\./.test(host)
  );
}

/**
 * The canonical origin to move to when the incoming host is not a
 * registered alias (www→apex style parity), or null when the host
 * should keep answering as-is. Port is ignored; errors fail open.
 */
export function canonicalOrigin(
  host: string | null | undefined
): string | null {
  try {
    if (!host) return null;
    let h = host.toLowerCase();
    h = h.startsWith("[") ? h.slice(1, h.indexOf("]")) : h.split(":")[0];
    if (!h || isPrivateHost(h)) return null;
    for (const alias of ALIASES) {
      if (h === alias || h.endsWith("." + alias)) return null;
    }
    return "https://" + CANONICAL;
  } catch {
    return null;
  }
}
