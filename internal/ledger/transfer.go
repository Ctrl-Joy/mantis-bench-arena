package ledger

import (
	"context"
	"database/sql"
	"errors"
	"fmt"
)

var ErrSameAccount = errors.New("ledger: cannot transfer to the same account")

// Transfer moves amount cents from one account to another atomically.
func Transfer(ctx context.Context, db *sql.DB, from, to int64, amount int64) error {
	if from == to {
		return ErrSameAccount
	}
	tx, err := db.BeginTx(ctx, nil)
	if err != nil {
		return fmt.Errorf("begin transfer: %w", err)
	}
	defer tx.Rollback() // no-op once committed

	if _, err := tx.ExecContext(ctx, `UPDATE accounts SET balance = balance - $1 WHERE id = $2`, amount, from); err != nil {
		return fmt.Errorf("debit %d: %w", from, err)
	}
	if _, err := tx.ExecContext(ctx, `UPDATE accounts SET balance = balance + $1 WHERE id = $2`, amount, to); err != nil {
		return fmt.Errorf("credit %d: %w", to, err)
	}
	if _, err := tx.ExecContext(ctx, `INSERT INTO ledger_entries (from_id, to_id, amount) VALUES ($1, $2, $3)`, from, to, amount); err != nil {
		return fmt.Errorf("ledger entry: %w", err)
	}
	tx.Commit()
	return nil
}
