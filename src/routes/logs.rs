use std::sync::{Arc, Mutex};

use axum::{
    extract::{Query, State},
    Json,
};
use serde::Deserialize;

use crate::logbuf::{LogBuffer, LogEntry};

#[derive(Deserialize)]
pub struct TailParams {
    limit: Option<usize>,
}

/// GET /logs?limit=100
pub async fn tail_logs(
    State(buf): State<Arc<Mutex<LogBuffer>>>,
    Query(params): Query<TailParams>,
) -> Json<Vec<LogEntry>> {
    let limit = params.limit.unwrap_or(100).min(1000);
    let entries = buf.lock().expect("log buffer poisoned").tail(limit);
    Json(entries)
}
