import type { RequestHandler } from "./$types";
import { handleCdnUploadPost, handleCdnUploadPut } from "#lib/server/cdnRouteHandlers.ts";

export const POST: RequestHandler = (event) => handleCdnUploadPost("b2", event);
export const PUT: RequestHandler = (event) => handleCdnUploadPut("b2", event);
