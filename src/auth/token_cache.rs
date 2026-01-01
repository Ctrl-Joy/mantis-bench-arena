use std::sync::Mutex;
use std::time::{Duration, Instant};

use serde::Deserialize;

#[derive(Deserialize)]
struct TokenResponse {
    access_token: String,
    expires_in: u64,
}

struct Cached {
    value: String,
    expires_at: Instant,
}

pub struct TokenCache {
    client: reqwest::Client,
    token_url: String,
    inner: Mutex<Option<Cached>>,
}

impl TokenCache {
    pub async fn token(&self) -> Result<String, reqwest::Error> {
        let mut guard = self.inner.lock().unwrap();
        if let Some(cached) = guard.as_ref() {
            if cached.expires_at > Instant::now() {
                return Ok(cached.value.clone());
            }
        }
        let resp: TokenResponse = self.client.post(&self.token_url).send().await?.json().await?;
        let expires_at = Instant::now() + Duration::from_secs(resp.expires_in.saturating_sub(60));
        *guard = Some(Cached { value: resp.access_token.clone(), expires_at });
        Ok(resp.access_token)
    }
}
