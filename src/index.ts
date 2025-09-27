

import type { Env } from "./types/Env";
import { ensureRequestId } from "./middleware/requestId";
function getCorsHeaders(env: Env, requestId?: string) {
  return {
    "Access-Control-Allow-Origin": env.SITE_DNS,
    "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
    "Access-Control-Allow-Credentials": "true",
    "Access-Control-Allow-Headers":
      "Content-Type, Authorization, X-Request-Id, X-Api-Key",
    "Content-Security-Policy": "frame-ancestors 'none';",
    ...(requestId ? { "X-Request-Id": requestId } : {}),
  };
}

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    const requestId = ensureRequestId(request);

    if (request.method === "OPTIONS") {
      return new Response(null, { headers: getCorsHeaders(env, requestId) });
    }

    return new Response(JSON.stringify({ error: "Not Found" }), {
      status: 404,
      headers: {
        "Access-Control-Allow-Origin": env.SITE_DNS,
        "Access-Control-Allow-Methods": "GET, POST, PATCH, OPTIONS",
        "Access-Control-Allow-Credentials": "true",
        "Access-Control-Allow-Headers":
          "Content-Type, Authorization, X-Request-Id, X-Api-Key",
        "Content-Security-Policy": "frame-ancestors 'none';",
        "Content-Type": "application/json",
        "X-Request-Id": requestId,
      },
    });
  },
};
