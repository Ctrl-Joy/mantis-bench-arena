import type { Redis } from "ioredis";
import { parseDuration } from "./util/duration";

const DEFAULT_TTL = process.env.CACHE_TTL ?? "10m";

export async function cacheSet(redis: Redis, key: string, value: unknown): Promise<void> {
  const ttlSeconds = parseDuration(DEFAULT_TTL);
  await redis.set(key, JSON.stringify(value), "EX", ttlSeconds);
}

export async function cacheGet<T>(redis: Redis, key: string): Promise<T | null> {
  const raw = await redis.get(key);
  return raw === null ? null : (JSON.parse(raw) as T);
}
