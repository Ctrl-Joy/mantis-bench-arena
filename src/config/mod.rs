use std::time::Duration;

use serde::Deserialize;

#[derive(Deserialize)]
struct RawConfig {
    request_timeout_ms: u64,
    cache_ttl_ms: u64,
}

pub struct Config {
    pub request_timeout: Duration,
    pub cache_ttl: Duration,
}

pub fn load(text: &str) -> Result<Config, Box<dyn std::error::Error>> {
    let raw: RawConfig = toml::from_str(text)?;
    Ok(Config {
        request_timeout: Duration::from_millis(raw.request_timeout_ms),
        cache_ttl: Duration::from_millis(raw.cache_ttl_ms),
    })
}
