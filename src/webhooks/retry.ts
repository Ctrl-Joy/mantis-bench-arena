import { parseDuration } from "../util/duration";
import { deliver, type WebhookEvent } from "./deliver";

const MAX_ATTEMPTS = 5;

export function scheduleRetry(event: WebhookEvent, attempt: number, retryDelay?: string): void {
  if (attempt >= MAX_ATTEMPTS) return;
  const delayMs = parseDuration(retryDelay ?? "5s") * 2 ** attempt;
  setTimeout(() => {
    deliver(event).catch(() => scheduleRetry(event, attempt + 1, retryDelay));
  }, delayMs);
}
