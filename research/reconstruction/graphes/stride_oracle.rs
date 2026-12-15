//! Independent schedule for trace replay. Count eligible opportunities in
//! each arithmetic progression instead of decrementing a pause counter.
#[derive(Default)]
pub struct Schedule {
    delta: Option<usize>,
    eligible: u64,
    retry_at: u64,
    failures: usize,
}

impl Schedule {
    pub fn begin(&mut self, previous: usize, depth: usize, enabled: bool) {
        let delta = depth.checked_sub(previous).filter(|&x| enabled && x != 0);
        if delta != self.delta || delta.is_none() {
            *self = Self {
                delta,
                ..Self::default()
            };
        }
    }

    pub fn due(&mut self) -> bool {
        self.eligible += 1;
        self.eligible >= self.retry_at
    }

    pub fn missed(&mut self) {
        if self.delta.is_some() {
            let pause = [0, 2, 4, 8, 16][self.failures];
            self.retry_at = self.eligible.saturating_add(1 + pause);
            self.failures = (self.failures + 1).min(4);
        }
    }
}
