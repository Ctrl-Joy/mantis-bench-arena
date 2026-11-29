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

// FetchAll returns prices for every SKU, keyed by SKU, running at most
// concurrency fetches at once. The first error cancels outstanding fetches.
func FetchAll(ctx context.Context, skus []string, fetch Fetcher, concurrency int) (map[string]Price, error) {
	if concurrency < 1 {
		concurrency = 1
	}
	ctx, cancel := context.WithCancel(ctx)
	defer cancel()

	var (
		wg       sync.WaitGroup
		mu       sync.Mutex
		firstErr error
		results  = make(map[string]Price, len(skus))
		sem      = make(chan struct{}, concurrency)
	)
	for _, sku := range skus {
		wg.Add(1)
		go func(sku string) {
			defer wg.Done()
			select {
			case sem <- struct{}{}:
				defer func() { <-sem }()
			case <-ctx.Done():
				return
			}
			p, err := fetch(ctx, sku)
			mu.Lock()
			defer mu.Unlock()
			if err != nil {
				if firstErr == nil {
					firstErr = err
					cancel()
				}
				return
			}
			results[sku] = p
		}(sku)
	}
	wg.Wait()
	if firstErr != nil {
		return nil, firstErr
	}
	if err := ctx.Err(); err != nil {
		return nil, err
	}
	return results, nil
}
