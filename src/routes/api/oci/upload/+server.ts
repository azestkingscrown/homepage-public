import type { RequestHandler } from "./$types";
import { handleCdnUploadPost, handleCdnUploadPut } from "#lib/server/cdnRouteHandlers.ts";

export const POST: RequestHandler = (event) => handleCdnUploadPost("oci", event);
export const PUT: RequestHandler = (event) => handleCdnUploadPut("oci", event);
