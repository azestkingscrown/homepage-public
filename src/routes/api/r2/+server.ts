import type { RequestHandler } from "./$types";
import { handleCdnGet, handleCdnPost } from "#lib/server/cdnRouteHandlers.ts";

export const GET: RequestHandler = (event) => handleCdnGet("r2", event);
export const POST: RequestHandler = (event) => handleCdnPost("r2", event);
