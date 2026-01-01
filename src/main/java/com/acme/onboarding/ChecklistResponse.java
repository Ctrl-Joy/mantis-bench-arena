package com.acme.onboarding;

import java.util.List;

public record ChecklistResponse(List<Task> tasks, long completed, int percent) {

    public static ChecklistResponse from(Checklist checklist) {
        return new ChecklistResponse(
            checklist.tasks(),
            checklist.completedCount(),
            checklist.completionPercent());
    }
}
