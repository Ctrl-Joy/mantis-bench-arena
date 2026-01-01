package com.acme.onboarding;

import java.util.List;

public final class Checklist {

    private final List<Task> tasks;

    public Checklist(List<Task> tasks) {
        this.tasks = List.copyOf(tasks);
    }

    public List<Task> tasks() {
        return tasks;
    }

    public long completedCount() {
        return tasks.stream().filter(Task::done).count();
    }

    /** Percentage of tasks done, from 0 to 100. An empty checklist counts as complete. */
    public int completionPercent() {
        int total = tasks.size();
        if (total == 0) {
            return 100;
        }
        int completed = (int) completedCount();
        return completed / total * 100;
    }
}
