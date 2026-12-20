// Date-only fields are calendar dates. Keep them in UTC on server and client.
export function formatDate(iso: string, withDay = false) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: withDay ? "numeric" : undefined,
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(iso));
}

// A role covering January through March spans three calendar months.
export function duration(start: string, end?: string) {
  const first = new Date(start);
  const last = end ? new Date(end) : new Date();
  const months = Math.max(
    0,
    (last.getUTCFullYear() - first.getUTCFullYear()) * 12 +
      last.getUTCMonth() -
      first.getUTCMonth() +
      1,
  );
  const years = Math.floor(months / 12);
  const remainder = months % 12;
  return [
    years ? `${years} yr${years === 1 ? "" : "s"}` : "",
    remainder ? `${remainder} mo${remainder === 1 ? "" : "s"}` : "",
  ].filter(Boolean).join(" ");
}
