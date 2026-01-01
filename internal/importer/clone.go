package importer

import (
	"context"
	"fmt"
	"os/exec"
	"time"
)

// Request is what the user submits on the import form.
type Request struct {
	RepoURL string
}

// Clone shallow-clones the repository into dir.
func Clone(ctx context.Context, req Request, dir string) error {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Minute)
	defer cancel()
	cmd := exec.CommandContext(ctx, "git", "clone", "--depth", "1", "--", req.RepoURL, dir)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("git clone failed: %w: %s", err, out)
	}
	return nil
}
