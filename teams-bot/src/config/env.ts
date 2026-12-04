const defaultPort = 3978;

export function port(): number {
  const raw = process.env.PORT;
  if (raw === undefined || raw.trim() === "") {
    return defaultPort;
  }

  const parsed = Number(raw);
  if (!Number.isInteger(parsed) || parsed <= 0) {
    return defaultPort;
  }

  return parsed;
}

export function allowUnauthenticatedRequests(): boolean {
  return process.env.DANGEROUSLY_ALLOW_UNAUTHENTICATED_REQUESTS === "true";
}
