import { NextResponse } from "next/server";
import { Liquid } from "liquidjs";

import {
  RATE_LIMIT_MAX_REQUESTS,
  RATE_LIMIT_WINDOW_MS,
  applyRateLimit,
  getClientIdentifier,
} from "@/lib/rate-limit";

const liquid = new Liquid();

export async function POST(request: Request) {
  const identifier = getClientIdentifier(request);
  const rate = applyRateLimit(identifier, RATE_LIMIT_MAX_REQUESTS, RATE_LIMIT_WINDOW_MS);

  if (!rate.allowed) {
    return NextResponse.json(
      {
        error: "Too many requests",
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

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON body" },
      { status: 400 },
    );
  }

  if (typeof payload !== "object" || payload === null) {
    return NextResponse.json(
      { error: "Body must be an object with template and data fields" },
      { status: 400 },
    );
  }

  const { template, data } = payload as { template?: unknown; data?: unknown };

  if (typeof template !== "string" || !template.trim()) {
    return NextResponse.json(
      { error: "template must be a non-empty string" },
      { status: 400 },
    );
  }

  if (typeof data !== "object" || data === null) {
    return NextResponse.json(
      { error: "data must be a JSON object" },
      { status: 400 },
    );
  }

  try {
    const html = await liquid.parseAndRender(template, data as Record<string, unknown>);

    return NextResponse.json({
      html,
      meta: {
        generatedAt: new Date().toISOString(),
        characters: html.length,
        rateLimit: {
          limit: RATE_LIMIT_MAX_REQUESTS,
          remaining: rate.remaining,
          windowSeconds: RATE_LIMIT_WINDOW_MS / 1000,
        },
      },
    });
  } catch (error) {
    return NextResponse.json(
      {
        error: "Failed to render template",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 422 },
    );
  }
}
