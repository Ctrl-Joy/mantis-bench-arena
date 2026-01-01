mod duration;

use std::time::Duration;

use serde::Deserialize;

pub use duration::{parse_duration, DurationError};

#[derive(Deserialize)]
struct RawConfig {
    request_timeout: String,
    cache_ttl: String,
}

pub struct Config {
    pub request_timeout: Duration,
    pub cache_ttl: Duration,
}

fn field(key: &str, value: &str) -> Result<Duration, Box<dyn std::error::Error>> {
    parse_duration(value).map_err(|e| format!("config key `{key}`: {e}").into())
}

pub fn load(text: &str) -> Result<Config, Box<dyn std::error::Error>> {
    let raw: RawConfig = toml::from_str(text)?;
    Ok(Config {
        request_timeout: field("request_timeout", &raw.request_timeout)?,
        cache_ttl: field("cache_ttl", &raw.cache_ttl)?,
    })
}
