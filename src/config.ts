function env(name: string, fallback: string): string {
  const value = process.env[name];
  return value && value.length > 0 ? value : fallback;
}

export const config = {
  port: Number(env("PORT", "3000")),
  logLevel: env("LOG_LEVEL", "info"),
  databaseUrl: env(
    "DATABASE_URL",
    "postgres://billing_app:Qm7vR2xKp9Lw4tZs@billing-db.prod.internal:5432/billing",
  ),
  redisUrl: env("REDIS_URL", "redis://localhost:6379/0"),
} as const;

export type Config = typeof config;
