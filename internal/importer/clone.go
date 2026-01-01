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
	Branch  string // optional
}

// Clone shallow-clones the repository (optionally a single branch) into dir.
func Clone(ctx context.Context, req Request, dir string) error {
	ctx, cancel := context.WithTimeout(ctx, 2*time.Minute)
	defer cancel()
	args := "--depth 1"
	if req.Branch != "" {
		args += " --branch " + req.Branch
	}
	cmd := exec.CommandContext(ctx, "sh", "-c", "git clone "+args+" "+req.RepoURL+" "+dir)
	if out, err := cmd.CombinedOutput(); err != nil {
		return fmt.Errorf("git clone failed: %w: %s", err, out)
	}
	return nil
}
