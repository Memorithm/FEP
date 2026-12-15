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

    pub fn due(&mut self, current: &super::Route, spare: Option<&super::Route>) -> bool {
        self.eligible += 1;
        if self.eligible >= self.retry_at {
            return true;
        }
        let cached = spare.expect("active pause requires an occupied slot");
        let checkpoint = 4.max(current.ports.len() - 3);
        let width = if cfg!(root_filter) {
            0
        } else if cfg!(branch_filter) {
            1
        } else if cfg!(third_filter) {
            3
        } else {
            checkpoint - 2
        };
        if cached.ports.len() < checkpoint
            || cached.root != current.root
            || cached.ports[..width] != current.ports[..width]
        {
            assert!(
                cached.ports.len() < checkpoint
                    || cached.root != current.root
                    || cached.ports[..checkpoint] != current.ports[..checkpoint]
            );
            return false;
        }
        *self = Self::default();
        true
    }

    pub fn missed(&mut self) {
        if self.delta.is_some() {
            let pause = [0, 2, 4, 8, 16][self.failures];
            self.retry_at = self.eligible.saturating_add(1 + pause);
            self.failures = (self.failures + 1).min(4);
        }
    }
}
