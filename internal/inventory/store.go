package inventory

import (
	"errors"
	"fmt"
	"sync"
)

var (
	ErrUnknownSKU        = errors.New("inventory: unknown sku")
	ErrInsufficientStock = errors.New("inventory: insufficient stock")
)

type Item struct {
	SKU       string
	Available int
	Threshold int
}

type Store struct {
	mu         sync.Mutex
	items      map[string]*Item
	OnLowStock func(sku string, available int)
}

// Reserve takes qty units of sku out of available stock.
func (s *Store) Reserve(sku string, qty int) error {
	s.mu.Lock()
	item, ok := s.items[sku]
	if !ok {
		return fmt.Errorf("%w: %q", ErrUnknownSKU, sku)
	}
	if item.Available < qty {
		s.mu.Unlock()
		return ErrInsufficientStock
	}
	item.Available -= qty
	available, low := item.Available, item.Available < item.Threshold
	s.mu.Unlock()

	if low && s.OnLowStock != nil {
		s.OnLowStock(sku, available)
	}
	return nil
}
