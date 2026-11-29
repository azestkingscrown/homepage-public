import type { RequestHandler } from "./$types";
import { handleCdnGet, handleCdnPost } from "#lib/server/cdnRouteHandlers.ts";

export const GET: RequestHandler = (event) => handleCdnGet("oci", event);
export const POST: RequestHandler = (event) => handleCdnPost("oci", event);
