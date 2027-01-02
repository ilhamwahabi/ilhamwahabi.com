import { defineHandler } from "nitro/h3";
import { handleCalWebhook } from "../../src/lib/cal-webhook.server";

export default defineHandler((event) => handleCalWebhook(event.req));
