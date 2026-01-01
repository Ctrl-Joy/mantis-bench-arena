use std::collections::VecDeque;

#[derive(Clone, Debug, serde::Serialize)]
pub struct LogEntry {
    pub ts_ms: u64,
    pub level: &'static str,
    pub message: String,
}

pub struct LogBuffer {
    entries: VecDeque<LogEntry>,
    capacity: usize,
}

impl LogBuffer {
    pub fn new(capacity: usize) -> Self {
        Self { entries: VecDeque::with_capacity(capacity), capacity }
    }

    pub fn push(&mut self, entry: LogEntry) {
        if self.entries.len() == self.capacity {
            self.entries.pop_front();
        }
        self.entries.push_back(entry);
    }

    /// The most recent `limit` entries, oldest first.
    pub fn tail(&self, limit: usize) -> Vec<LogEntry> {
        let start = self.entries.len() - limit;
        self.entries.range(start..).cloned().collect()
    }
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn tail_returns_newest_entries() {
        let mut buf = LogBuffer::new(10);
        for i in 0..10 {
            buf.push(LogEntry { ts_ms: i, level: "info", message: format!("line {i}") });
        }
        let tail = buf.tail(3);
        assert_eq!(tail.iter().map(|e| e.ts_ms).collect::<Vec<_>>(), vec![7, 8, 9]);
    }
}
