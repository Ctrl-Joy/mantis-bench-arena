use std::path::PathBuf;

use axum::{
    extract::Query,
    http::{header, StatusCode},
    response::IntoResponse,
};
use serde::Deserialize;

const ATTACHMENTS_DIR: &str = "/var/lib/helpdesk/attachments";

#[derive(Deserialize)]
pub struct AttachmentQuery {
    name: String,
}

/// GET /attachments?name=<ticket-id>/<file>
pub async fn get_attachment(
    Query(q): Query<AttachmentQuery>,
) -> Result<impl IntoResponse, StatusCode> {
    if q.name.is_empty() {
        return Err(StatusCode::BAD_REQUEST);
    }
    let path = PathBuf::from(ATTACHMENTS_DIR).join(&q.name);
    let bytes = tokio::fs::read(&path).await.map_err(|err| match err.kind() {
        std::io::ErrorKind::NotFound => StatusCode::NOT_FOUND,
        _ => StatusCode::INTERNAL_SERVER_ERROR,
    })?;
    let mime = mime_guess::from_path(&path).first_or_octet_stream();
    Ok((
        [
            (header::CONTENT_TYPE, mime.to_string()),
            (header::CONTENT_DISPOSITION, "attachment".to_string()),
        ],
        bytes,
    ))
}
