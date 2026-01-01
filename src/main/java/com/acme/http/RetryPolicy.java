package com.acme.http;

public final class RetryPolicy {

    private final int maxAttempts;
    private final long backoffMillis;

    public RetryPolicy(int maxAttempts, long backoffMillis) {
        if (maxAttempts < 1) throw new IllegalArgumentException("maxAttempts must be >= 1");
        if (backoffMillis < 0) throw new IllegalArgumentException("backoffMillis must be >= 0");
        this.maxAttempts = maxAttempts;
        this.backoffMillis = backoffMillis;
    }

    public int maxAttempts() { return maxAttempts; }

    /** Exponential backoff before the given (1-based) retry attempt. */
    public long delayBefore(int attempt) {
        return backoffMillis << Math.min(attempt - 1, 10);
    }
}
