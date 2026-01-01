package pricing

import (
	"context"
	"sync"
)

// Price is a supplier price in cents.
type Price struct {
	SKU   string
	Cents int64
}

// Fetcher returns the current supplier price for a SKU.
type Fetcher func(ctx context.Context, sku string) (Price, error)

// FetchAll returns prices for every SKU, keyed by SKU, fetching them concurrently.
func FetchAll(ctx context.Context, skus []string, fetch Fetcher) (map[string]Price, error) {
	results := make(map[string]Price, len(skus))
	var (
		wg       sync.WaitGroup
		mu       sync.Mutex
		firstErr error
	)
	for _, sku := range skus {
		wg.Add(1)
		go func(sku string) {
			defer wg.Done()
			p, err := fetch(ctx, sku)
			if err != nil {
				mu.Lock()
				if firstErr == nil {
					firstErr = err
				}
				mu.Unlock()
				return
			}
			results[sku] = p
		}(sku)
	}
	wg.Wait()
	if firstErr != nil {
		return nil, firstErr
	}
	return results, nil
}
