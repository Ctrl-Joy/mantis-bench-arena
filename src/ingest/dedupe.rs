use crate::ingest::Event;

/// Remove events with a duplicate id from an ingest batch.
///
/// Called for every batch on the ingest hot path; batches hold up to 50,000 events.
pub fn dedupe_events(mut events: Vec<Event>) -> Vec<Event> {
    events.sort_by(|a, b| a.id.cmp(&b.id));
    events.dedup_by(|a, b| a.id == b.id);
    events
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn removes_duplicates() {
        let events = vec![Event::new("b"), Event::new("a"), Event::new("b")];
        assert_eq!(dedupe_events(events).len(), 2);
    }
}
