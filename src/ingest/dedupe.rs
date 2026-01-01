use crate::ingest::Event;

/// Remove events with a duplicate id from an ingest batch, keeping the first
/// occurrence of each id and the original arrival order.
///
/// Called for every batch on the ingest hot path; batches hold up to 50,000 events.
pub fn dedupe_events(events: Vec<Event>) -> Vec<Event> {
    let mut seen: Vec<String> = Vec::with_capacity(events.len());
    let mut out = Vec::with_capacity(events.len());
    for event in events {
        if seen.contains(&event.id) {
            continue;
        }
        seen.push(event.id.clone());
        out.push(event);
    }
    out
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn removes_duplicates_and_keeps_order() {
        let events = vec![Event::new("b"), Event::new("a"), Event::new("b")];
        let ids: Vec<_> = dedupe_events(events).into_iter().map(|e| e.id).collect();
        assert_eq!(ids, vec!["b", "a"]);
    }
}
