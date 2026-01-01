package pricing

import "context"

// Price is a supplier price in cents.
type Price struct {
	SKU   string
	Cents int64
}

// Fetcher returns the current supplier price for a SKU.
type Fetcher func(ctx context.Context, sku string) (Price, error)

// FetchAll returns prices for every SKU, keyed by SKU.
func FetchAll(ctx context.Context, skus []string, fetch Fetcher) (map[string]Price, error) {
	results := make(map[string]Price, len(skus))
	for _, sku := range skus {
		p, err := fetch(ctx, sku)
		if err != nil {
			return nil, err
		}
		results[sku] = p
	}
	return results, nil
}
