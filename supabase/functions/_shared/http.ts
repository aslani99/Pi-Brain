function parseAllowedOrigins(): string[] {
  const raw = Deno.env.get("APP_ALLOWED_ORIGIN") ?? "";
  return raw
    .split(",")
    .map((item) => item.trim().replace(/\/+$/, ""))
    .filter(Boolean);
}

function resolveAllowedOrigin(req: Request): { allowed: boolean; headerValue: string } {
  const allowedOrigins = parseAllowedOrigins();
  const requestOrigin = req.headers.get("origin")?.trim().replace(/\/+$/, "") ?? "";
  if (allowedOrigins.length === 0) {
    return { allowed: true, headerValue: requestOrigin || "*" };
  }
  if (!requestOrigin) {
    return { allowed: true, headerValue: allowedOrigins[0] };
  }
  const matched = allowedOrigins.includes(requestOrigin);
  return { allowed: matched, headerValue: matched ? requestOrigin : "null" };
}

function isOriginAllowed(req: Request): boolean {
  return resolveAllowedOrigin(req).allowed;
}

export function corsHeaders(req: Request): Record<string, string> {
  const { headerValue } = resolveAllowedOrigin(req);
  return {
    "Access-Control-Allow-Origin": headerValue,
    "Access-Control-Allow-Headers": "authorization, x-client-info, apikey, content-type, x-pi-admin-secret",
    "Access-Control-Allow-Methods": "POST, OPTIONS",
    "Vary": "Origin",
  };
}

export function json(req: Request, body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { ...corsHeaders(req), "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff" },
  });
}

export function handleOptions(req: Request): Response | null {
  if (!isOriginAllowed(req)) {
    return new Response(JSON.stringify({ error: "Origin is not allowed." }), {
      status: 403,
      headers: { "Content-Type": "application/json; charset=utf-8", "Vary": "Origin" },
    });
  }
  if (req.method === "OPTIONS") return new Response("ok", { headers: corsHeaders(req) });
  if (req.method !== "POST") return json(req, { error: "Method not allowed" }, 405);
  return null;
}

export function bearerToken(req: Request): string | null {
  const value = req.headers.get("authorization") ?? "";
  const match = value.match(/^Bearer\s+(.+)$/i);
  return match?.[1]?.trim() || null;
}
