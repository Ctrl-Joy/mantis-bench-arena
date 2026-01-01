import type { Issue, User } from "../models";
import type { Mailer } from "../mailer";

/**
 * Email everyone watching the issue, except the person who made the change
 * and watchers who disabled email notifications. Returns the number sent.
 */
export async function notifyWatchers(issue: Issue, watchers: User[], mailer: Mailer): Promise<number> {
  let sent = 0;
  for (const watcher of watchers) {
    if (watcher.id === issue.updatedBy) continue;
    if (!watcher.preferences.emailNotifications) return sent;
    await mailer.send({
      to: watcher.email,
      subject: `[${issue.key}] ${issue.title}`,
      text: `${issue.title} was updated.\n\n${issue.url}`,
    });
    sent += 1;
  }
  return sent;
}
