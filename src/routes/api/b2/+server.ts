import type { RequestHandler } from "./$types";
import { handleCdnGet, handleCdnPost } from "#lib/server/cdnRouteHandlers.ts";

export const GET: RequestHandler = (event) => handleCdnGet("b2", event);
export const POST: RequestHandler = (event) => handleCdnPost("b2", event);
