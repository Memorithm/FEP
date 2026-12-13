// Independent reference: canonical BFS with direct node access. Never called by the learner.
// Predict the counts (including bit masks) analytically and hash the ordered adjacency list.
'use strict';
const assert = require('node:assert/strict');

const t = {exhaustive: 0, cases: 0, full: 0, vertices: 0, arcs: 0, reads: 0,
    writes: 0, batch_writes: 0, batch_reads: 0, batch_resets: 0,
    gate_checks: 0, digest: 0, boolean_rows: 0, phase_rows: 0};
function feed(x) {
    t.digest = Math.imul(t.digest ^ x, 16777619) >>> 0;
}
const costs = [{reads: 1, writes: 0, first: 0}];
function cost(k) {
    if (!costs[k]) {
        costs[k] = {
            reads: Math.ceil(Math.log2(k + 1)),
            writes: costs[k - 1].writes + k.toString(2).split('1').length - 1,
            first: Math.ceil(k / 2)
        };
    }
    return costs[k];
}
function visit(roots, rows) {
    const ids = new Map(), queue = [], adjacency = [];
    let maxChoices = 0;
    function see(v) {
        t.batch_reads++;
        if (ids.has(v)) {
            const i = ids.get(v);
            maxChoices = ids.size;
            // Minimum number of low bits distinguishing i from every other candidate.
            const radius = Math.max(i, ids.size - 1 - i);
            t.batch_reads += Math.ceil(Math.log2(1 + radius));
        }
        const c = cost(ids.size);
        t.reads += c.reads;
        t.writes += c.writes;
        if (!ids.has(v)) {
            ids.set(v, ids.size);
            queue.push(v);
        }
        return ids.get(v);
    }
    const outputs = roots.map(see);
    for (const v of queue) {
        const ports = rows[v].map(see);
        adjacency.push(ports);
        t.arcs += ports.length;
        if (ports.length === 2) t.gate_checks += 3;
        // First missing port stops on bit zero, after marking all odd codes.
        t.reads++;
        t.writes += cost(ids.size).first;
    }
    t.batch_reads += queue.length;
    t.batch_writes += queue.length + cost(Math.max(0, maxChoices - 1)).writes;
    t.batch_resets += 1 + Math.ceil(Math.log2(maxChoices || 1));
    t.cases++;
    t.full += Number(queue.length === rows.length);
    t.vertices += queue.length;
    feed(queue.length);
    feed(outputs.length);
    outputs.forEach(feed);
    for (const row of adjacency) {
        feed(row.length);
        row.forEach(feed);
    }
    return adjacency;
}

for (let n = 1; n <= 4; ++n) {
    const alphabet = [[]], rows = Array(n);
    for (let a = 0; a < n; a++) alphabet.push([a]);
    for (let a = 0; a < n; a++) {
        for (let b = 0; b < n; b++) alphabet.push([a,b]);
    }
    function enumerate(pos) {
        if (pos < 0) {
            visit([0], rows);
            return;
        }
        for (const row of alphabet) {
            rows[pos] = row;
            enumerate(pos - 1);
        }
    }
    enumerate(n - 1);
}
t.exhaustive = t.cases;
assert.equal(t.exhaustive, 3 + 7**2 + 13**3 + 21**4);
const A = [[],[],[],[],[0,2],[1,2],[4,5],[3,6]];
const B = [[],[],[],[],[0,2],[3,4],[1,4],[5,6]];
assert.notDeepEqual(visit([7], A), visit([7], B));
const phase = (x,y) => ((x ^ y) & 1) ? y : x;
const and = (x,y) => x & y;
function evaluate(rows, values, op) {
    const run = i => rows[i].length ? op(...rows[i].map(run)) : values[i];
    return run(7);
}
for (const [q, op, metric] of [[2, and, 'boolean_rows'], [4, phase, 'phase_rows']]) {
    for (let i = 0; i < q**4; i++) {
        const x = Array.from({length: 4}, (_, j) => Math.floor(i / q**j) % q);
        const y = evaluate(A,x,op);
        assert.equal(y, evaluate(B,x,op));
        assert.equal(y, q === 2 ? x.reduce(and) : phase(x[3],phase(x[0],x[2])));
        t[metric]++;
    }
}
const clones = v => [[],[],[],[],[],[0,1],[0,1],[5,2],[v,3],[6,4]];
assert.notDeepEqual(visit([7,8,9], clones(5)), visit([7,8,9], clones(6)));
const tail = [[2],[],[2,1,1,0,1],[3]];
assert.deepEqual(visit([2,0,2],tail), visit([2,0,2],tail.slice(0,3)));
assert.deepEqual(visit([],tail), []);
for (const n of [7,8,9,17,33,65,129,256]) {
    visit([0,Math.floor(n/2),0], Array.from({length:n}, (_,i) => [(i+1)%n,(17*i+3)%n]));
}
console.log(JSON.stringify({status:'PASS_GRAPH_PROBE_REFERENCE',totals:t},null,2));
