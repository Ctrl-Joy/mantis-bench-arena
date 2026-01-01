use axum::{routing::get, Router};

use crate::routes::{attachments, health, tickets};

/// Build the HTTP router for the helpdesk API.
pub fn build() -> Router {
    Router::new()
        .route("/health", get(health::check))
        .route("/tickets", get(tickets::index))
        .route("/tickets/:id", get(tickets::show))
        .route("/attachments", get(attachments::get_attachment))
}
