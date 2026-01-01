import type { Issue, User } from "../models";
import type { Mailer } from "../mailer";

/** Email everyone watching the issue, except the person who made the change. */
export async function notifyWatchers(issue: Issue, watchers: User[], mailer: Mailer): Promise<void> {
  for (const watcher of watchers) {
    if (watcher.id === issue.updatedBy) continue;
    await mailer.send({
      to: watcher.email,
      subject: `[${issue.key}] ${issue.title}`,
      text: `${issue.title} was updated.\n\n${issue.url}`,
    });
  }
}
