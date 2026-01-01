package httpx

import (
	"log/slog"
	"net/http"
	"strconv"

	"example.com/api/internal/limiter"
)

// RateLimit rejects requests from clients that exceed lim.
func RateLimit(lim *limiter.Limiter, next http.Handler) http.Handler {
	retryAfter := strconv.Itoa(int(lim.Window().Seconds()))
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		key := ClientKey(r)
		allowed := lim.Allow(key)
		if !allowed {
			next.ServeHTTP(w, r)
			return
		}
		slog.Warn("rate limit exceeded", "key", key, "path", r.URL.Path)
		w.Header().Set("Retry-After", retryAfter)
		http.Error(w, "rate limit exceeded", http.StatusTooManyRequests)
	})
}
