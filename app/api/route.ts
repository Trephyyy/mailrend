import { NextResponse } from "next/server";

import {
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  applyRateLimit,
  getClientIdentifier,
} from "@/lib/rate-limit";

const commands = [
  {
    method: "GET",
    path: "/api",
    description: "Returns public command metadata and current rate-limit status.",
    body: null,
  },
  {
    method: "POST",
    path: "/api/render",
    description: "Compile a Liquid template with a JSON payload and receive HTML back.",
    body: {
      template: "string",
      data: "Record<string, unknown>",
    },
  },
];

const windowSeconds = RATE_LIMIT_WINDOW_MS / 1000;

export async function GET(request: Request) {
  const identifier = getClientIdentifier(request);
  const rate = applyRateLimit(identifier, RATE_LIMIT_MAX_REQUESTS, RATE_LIMIT_WINDOW_MS);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests",
        message: "Hold on a moment and try again.",
        retryAfterSeconds: rate.retryAfterSeconds,
      },
      {
        status: 429,
        headers: {
          "Retry-After": rate.retryAfterSeconds.toString(),
        },
      },
    );
  }

  return NextResponse.json({
    name: "MailRend public API",
    description: "Stateless endpoints for rendering Liquid templates without an account.",
    commands,
    rateLimit: {
      limit: RATE_LIMIT_MAX_REQUESTS,
      windowSeconds,
      remaining: rate.remaining,
    },
  });
}
