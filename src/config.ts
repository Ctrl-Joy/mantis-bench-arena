function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) {
    throw new Error(`missing required environment variable ${name}`);
  }
  return value;
}

export const config = {
  port: Number(requireEnv("PORT")),
  logLevel: requireEnv("LOG_LEVEL"),
  databaseUrl: requireEnv("DATABASE_URL"),
  redisUrl: requireEnv("REDIS_URL"),
} as const;

export type Config = typeof config;
