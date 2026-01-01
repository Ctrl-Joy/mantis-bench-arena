package pricing

import (
	"encoding/json"
	"net/http"
	"strings"
)

const (
	fetchConcurrency  = 8
	maxSKUsPerRequest = 100
)

// Handler serves GET /prices?skus=a,b,c.
func Handler(fetch Fetcher) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		skus := strings.Split(r.URL.Query().Get("skus"), ",")
		if len(skus) > maxSKUsPerRequest {
			http.Error(w, "too many skus", http.StatusBadRequest)
			return
		}
		prices, err := FetchAll(r.Context(), skus, fetch, fetchConcurrency)
		if err != nil {
			http.Error(w, "price lookup failed", http.StatusBadGateway)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(prices)
	}
}
