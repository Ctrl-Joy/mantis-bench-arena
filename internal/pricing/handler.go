package pricing

import (
	"encoding/json"
	"net/http"
	"strings"
)

// Handler serves GET /prices?skus=a,b,c.
func Handler(fetch Fetcher) http.HandlerFunc {
	return func(w http.ResponseWriter, r *http.Request) {
		skus := strings.Split(r.URL.Query().Get("skus"), ",")
		prices, err := FetchAll(r.Context(), skus, fetch)
		if err != nil {
			http.Error(w, "price lookup failed", http.StatusBadGateway)
			return
		}
		w.Header().Set("Content-Type", "application/json")
		_ = json.NewEncoder(w).Encode(prices)
	}
}
