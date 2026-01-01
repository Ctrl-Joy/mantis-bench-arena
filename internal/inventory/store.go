package inventory

import (
	"errors"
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
	mu    sync.Mutex
	items map[string]*Item
}

// Reserve takes qty units of sku out of available stock.
func (s *Store) Reserve(sku string, qty int) error {
	s.mu.Lock()
	defer s.mu.Unlock()
	item, ok := s.items[sku]
	if !ok {
		return ErrUnknownSKU
	}
	if item.Available < qty {
		return ErrInsufficientStock
	}
	item.Available -= qty
	return nil
}
