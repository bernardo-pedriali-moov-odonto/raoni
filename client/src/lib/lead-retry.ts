// Handles both Retry-After formats without trusting arbitrary response values.
export function leadRetrySeconds(
  status: number,
  header: string | null,
  bodySeconds: unknown,
  now = Date.now(),
) {
  const fromHeader = header
    ? (/^\d+$/.test(header) ? Number(header) : Math.ceil((Date.parse(header) - now) / 1000))
    : NaN;
  const seconds = Number.isFinite(fromHeader) && fromHeader > 0 ? fromHeader
    : typeof bodySeconds === "number" && Number.isFinite(bodySeconds) && bodySeconds > 0 ? bodySeconds
    : status === 429 ? 60 : 0;
  return Math.min(24 * 60 * 60, Math.ceil(seconds));
}
