package com.acme.http;

import java.util.Map;

public final class RetryPolicy {

    private final long backoffMillis;
    private final int maxAttempts;

    public RetryPolicy(long backoffMillis, int maxAttempts) {
        if (maxAttempts < 1) throw new IllegalArgumentException("maxAttempts must be >= 1");
        if (backoffMillis < 0) throw new IllegalArgumentException("backoffMillis must be >= 0");
        this.backoffMillis = backoffMillis;
        this.maxAttempts = maxAttempts;
    }

    /** Build from a retry.yml section: {backoffMillis: 200, maxAttempts: 3}. */
    public static RetryPolicy fromConfig(Map<String, Object> section) {
        long backoff = ((Number) section.getOrDefault("backoffMillis", 200)).longValue();
        int attempts = ((Number) section.getOrDefault("maxAttempts", 3)).intValue();
        return new RetryPolicy(backoff, attempts);
    }

    public int maxAttempts() { return maxAttempts; }

    /** Exponential backoff before the given (1-based) retry attempt. */
    public long delayBefore(int attempt) {
        return backoffMillis << Math.min(attempt - 1, 10);
    }
}
