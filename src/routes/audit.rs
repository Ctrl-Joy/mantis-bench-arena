use std::sync::Arc;

use axum::{extract::State, Json};

use crate::{audit::AuditEvent, AppState};

/// GET /audit
pub async fn list_events(State(state): State<Arc<AppState>>) -> Json<Vec<AuditEvent>> {
    let events = state.audit.recent().await;
    Json(events)
}
