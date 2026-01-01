package plugins

import (
	"context"
	"encoding/json"
	"fmt"
	"io"
	"net/http"
	"net/url"
)

// Manifest describes a plugin published to the registry.
type Manifest struct {
	Name    string   `json:"name"`
	Version string   `json:"version"`
	Entry   string   `json:"entry"`
	Scopes  []string `json:"scopes"`
}

// Registry is a client for the plugin registry.
type Registry struct {
	BaseURL string
	HTTP    *http.Client
}

// FetchManifest downloads and decodes the manifest for the named plugin.
func (r *Registry) FetchManifest(ctx context.Context, name string) (*Manifest, error) {
	u := fmt.Sprintf("%s/plugins/%s/manifest.json", r.BaseURL, url.PathEscape(name))
	req, err := http.NewRequestWithContext(ctx, http.MethodGet, u, nil)
	if err != nil {
		return nil, err
	}
	resp, err := r.HTTP.Do(req)
	if err != nil {
		return nil, fmt.Errorf("fetch manifest %q: %w", name, err)
	}
	if resp.StatusCode != http.StatusOK {
		return nil, fmt.Errorf("fetch manifest %q: unexpected status %d", name, resp.StatusCode)
	}
	defer resp.Body.Close()

	var m Manifest
	if err := json.NewDecoder(io.LimitReader(resp.Body, 1<<20)).Decode(&m); err != nil {
		return nil, fmt.Errorf("decode manifest %q: %w", name, err)
	}
	return &m, nil
}
