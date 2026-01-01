package httpx

import (
	"net/http"

	"example.com/api/internal/limiter"
)

// RateLimit rejects requests from clients that exceed lim.
func RateLimit(lim *limiter.Limiter, next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		key := ClientKey(r)
		if !lim.Allow(key) {
			http.Error(w, "rate limit exceeded", http.StatusTooManyRequests)
			return
		}
		next.ServeHTTP(w, r)
	})
}
