import { defineHandler } from "nitro/h3";
import { proxyPostHogRequest } from "../../src/lib/posthog-proxy";

export default defineHandler(({ req }) => {
  switch (req.method) {
    case "OPTIONS":
      return new Response(null, { status: 204 });
    case "GET":
    case "POST":
      return proxyPostHogRequest(req);
    default:
      return new Response(null, { status: 405 });
  }
});
