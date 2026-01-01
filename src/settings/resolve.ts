export interface NotificationSettings {
  email: boolean;
  push: boolean;
  digest: "off" | "daily" | "weekly";
  quietHoursStart: number;
  quietHoursEnd: number;
}

export const ACCOUNT_DEFAULTS: NotificationSettings = {
  email: true,
  push: true,
  digest: "daily",
  quietHoursStart: 22,
  quietHoursEnd: 7,
};

/**
 * Apply workspace overrides on top of the account-level defaults.
 * Keys that are undefined in `overrides` keep their default value.
 */
export function resolveSettings(
  defaults: NotificationSettings,
  overrides: Partial<NotificationSettings>,
): NotificationSettings {
  const result: Record<string, unknown> = { ...defaults };
  for (const [key, value] of Object.entries(overrides)) {
    if (value !== undefined) {
      result[key] = defaults[key as keyof NotificationSettings];
    }
  }
  return result as unknown as NotificationSettings;
}
