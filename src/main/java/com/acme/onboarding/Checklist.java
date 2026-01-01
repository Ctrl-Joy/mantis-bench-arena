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
}
