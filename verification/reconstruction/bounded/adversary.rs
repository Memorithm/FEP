//! Bounded transcript tests, independent of any static graph simulator.
//! An accepted transcript only establishes structural and accounting consistency.

use crate::probe::{
    reconstruct_with_reset_policy, Limits, Operation, ResetPolicy, Route, Stats, TryProbe,
};

struct Adversary {
    code: u64,
    left: usize,
    attempted: Stats,
    fail_at: Option<u64>,
}

impl Adversary {
    fn attempt(&mut self, op: Operation, route: Option<&Route>) -> Result<(), u64> {
        self.attempted.calls += 1;
        match op {
            Operation::Read => self.attempted.reads += 1,
            Operation::Write => self.attempted.writes += 1,
            Operation::Reset => self.attempted.resets += 1,
        }
        if let Some(r) = route {
            self.attempted.route_steps += r.ports.len() as u64;
            self.attempted.max_route_len = self.attempted.max_route_len.max(r.ports.len());
        }
        if self.fail_at == Some(self.attempted.calls) {
            Err(self.attempted.calls)
        } else {
            Ok(())
        }
    }
}

impl TryProbe for Adversary {
    type Error = u64;

    fn reset(&mut self) -> Result<(), u64> {
        self.attempt(Operation::Reset, None)
    }

    fn write(&mut self, r: &Route) -> Result<(), u64> {
        self.attempt(Operation::Write, Some(r))
    }

    fn read(&mut self, r: &Route) -> Result<u8, u64> {
        self.attempt(Operation::Read, Some(r))?;
        if self.left == 0 {
            Ok(3)
        } else {
            let phase = (self.code % 4) as u8;
            self.code /= 4;
            self.left -= 1;
            Ok(phase)
        }
    }
}

/// Return (tested transcripts, accepted transcripts).
pub fn run() -> (u64, u64) {
    run_with_policy(ResetPolicy::EveryPass)
}

/// Exercise the same hostile response space with either reset policy.
pub fn run_with_policy(policy: ResetPolicy) -> (u64, u64) {
    let mut cases = 0u64;
    let mut successes = 0u64;
    for code in 0..4u64.pow(8) {
        for roots in [0, 1, 2] {
            for fail_at in [None, Some(1), Some(2), Some(3), Some(8)] {
                let mut probe = Adversary {
                    code,
                    left: 8,
                    attempted: Stats::default(),
                    fail_at,
                };
                let limits = Limits {
                    max_roots: 2,
                    max_vertices: 4,
                    max_edges: 6,
                    max_route_len: 4,
                    max_calls: 20,
                    max_route_steps: 16,
                };
                let result = reconstruct_with_reset_policy(roots, &mut probe, limits, policy);
                let stats = match result {
                    Ok(result) => {
                        successes += 1;
                        assert_eq!(result.graph.sources.len(), result.witnesses.len());
                        assert!(result
                            .graph
                            .roots
                            .iter()
                            .all(|i| *i < result.graph.sources.len()));
                        assert!(result
                            .graph
                            .sources
                            .iter()
                            .flatten()
                            .all(|i| *i < result.graph.sources.len()));
                        result.stats
                    }
                    Err(failure) => failure.stats,
                };
                assert_eq!(stats.calls, probe.attempted.calls);
                assert_eq!(stats.reads, probe.attempted.reads);
                assert_eq!(stats.writes, probe.attempted.writes);
                assert_eq!(stats.resets, probe.attempted.resets);
                assert_eq!(stats.route_steps, probe.attempted.route_steps);
                assert_eq!(stats.max_route_len, probe.attempted.max_route_len);
                assert!(stats.calls <= limits.max_calls);
                assert!(stats.route_steps <= limits.max_route_steps);
                assert!(stats.representative_routes <= limits.max_vertices);
                assert!(stats.max_route_len <= limits.max_route_len);
                cases += 1;
            }
        }
    }
    (cases, successes)
}
