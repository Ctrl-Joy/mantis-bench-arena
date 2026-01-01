package ledger

import (
	"context"
	"database/sql"
	"errors"
)

var ErrSameAccount = errors.New("ledger: cannot transfer to the same account")

// Transfer moves amount cents from one account to another.
func Transfer(ctx context.Context, db *sql.DB, from, to int64, amount int64) error {
	if from == to {
		return ErrSameAccount
	}
	if _, err := db.ExecContext(ctx, `UPDATE accounts SET balance = balance - $1 WHERE id = $2`, amount, from); err != nil {
		return err
	}
	if _, err := db.ExecContext(ctx, `UPDATE accounts SET balance = balance + $1 WHERE id = $2`, amount, to); err != nil {
		return err
	}
	return nil
}
