import { ACCOUNT_DEFAULTS, resolveSettings, type NotificationSettings } from "./resolve";
import { workspaceSettings } from "../db/workspaceSettings";

/** Settings that apply to members of the workspace. */
export async function effectiveSettings(workspaceId: string): Promise<NotificationSettings> {
  const overrides = await workspaceSettings.get(workspaceId);
  return resolveSettings(ACCOUNT_DEFAULTS, overrides ?? {});
}

/** Replace the workspace's overrides; pass {} to go back to the account defaults. */
export async function saveOverrides(
  workspaceId: string,
  overrides: Partial<NotificationSettings>,
): Promise<void> {
  await workspaceSettings.put(workspaceId, overrides);
}
