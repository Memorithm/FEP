#!/usr/bin/env python3
"""Replay ternary terminal strategies and the global 43/20 certificate."""
import json
from dataclasses import dataclass
from itertools import permutations, product
from math import comb
from pathlib import Path

from verify_root_split import (
    check, evaluate, induction_certificate, reconstruct, root_costs, split_reader,
    tree_splits, trees,
)

SMALL = 1280
BASE = 2 * SMALL
POLICIES = (Path(__file__).resolve().parents[2] / "results" / "reconstruction"
            / "ternary_policies.json")


@dataclass(frozen=True)
class Decision:
    word: tuple
    one: object
    two: object


def decode_word(code, n):
    check(type(code) is int and 0 <= code < 3**(n-1), "invalid ternary query")
    digits = [0] * (n-1) + [2]
    for i in reversed(range(n-1)):
        code, digits[i] = divmod(code, 3)
    return tuple(digits)


def load_policies():
    data = json.loads(POLICIES.read_text(encoding="utf-8"))
    check(set(data) == {"5", "8"}, "unexpected terminal sizes")
    terminals, costs = {}, {}
    for key, preorder in data.items():
        n = int(key)
        codes = iter(preorder)

        def parse(candidates):
            if len(candidates) == 1:
                return candidates[0], 0
            code = next(codes, None)
            check(code is not None, "incomplete policy")
            word = decode_word(code, n)
            ones, twos = [], []
            for tree in candidates:
                value = evaluate(tree, word)
                check(value in (1, 2), "unexpected local output")
                (ones if value == 1 else twos).append(tree)
            check(ones and twos, "constant query in certificate")
            left, left_depth = parse(ones)
            right, right_depth = parse(twos)
            return Decision(word, left, right), 1 + max(left_depth, right_depth)

        decision, depth = parse(trees(0, n))
        check(next(codes, None) is None, "unused policy suffix")
        costs[n] = depth
        terminals[n] = terminal_reader(decision)
    return terminals, costs


def terminal_reader(root):
    def read(offset, ask):
        node = root
        while isinstance(node, Decision):
            value = ask(node.word)
            node = node.one if value == 1 else node.two
        splits = {}
        tree_splits(node, splits)
        return {(offset+a, offset+b): offset+j for (a, b), j in splits.items()}
    return read


def lookup_evaluate(tree, word):
    """Independent literal table of the ternary law, used by the hidden oracle."""
    if isinstance(tree, int):
        return word[tree]
    a, b = tree
    table = ((0, 1, 1), (0, 1, 2), (1, 1, 2))
    return table[lookup_evaluate(a, word)][lookup_evaluate(b, word)]


def five_leaf_example():
    counts = [[0, 0] for _ in range(4)]
    word = (0, 2, 0, 1, 2)
    for tree in trees(0, 5):
        splits = {}
        tree_splits(tree, splits)
        counts[splits[0, 5]-1][lookup_evaluate(tree, word)-1] += 1
    check(counts == [[5, 0], [1, 1], [1, 1], [0, 5]], "five-leaf partition")
    # Disjoint root-only decision prefixes must reserve at least these capacities.
    reserved = sum(1 << (sum(row)-1).bit_length() for row in counts)
    check(reserved == 20 and reserved > 2**4, "root-only obstruction")


def check_literature_and_ancestry():
    published = ((0, 0, 0), (1, 1, 0), (2, 0, 2))
    rename = (1, 0, 2)
    for a, b in product(range(3), repeat=2):
        value = a + (b > a) - (b < a)
        check(rename[value] == published[rename[b]][rename[a]], "CW33 opposite")

    k4 = ((0, 1, 0), (0, 1, 2), (2, 1, 2))
    codes = set()
    for labels in permutations(range(3)):
        for opposite in (False, True):
            code = 0
            for x, y in permutations(range(3), 2):
                a, b = labels.index(x), labels.index(y)
                value = k4[b][a] if opposite else k4[a][b]
                code = 3 * code + labels[value]
            codes.add(code)
    check(codes == {52, 200, 208, 260, 268, 416}, "K=4 codes")

    family = trees(0, 4)
    signatures = set()
    for word in product(range(3), repeat=4):
        values = [lookup_evaluate(tree, word) for tree in family]
        signatures.add("".join(str(int(v != values[0])) for v in values))
    check(signatures == {"00000", "00010", "00011", "00111", "01011", "01111"},
          "four-block obstruction")

    def parent_map(tree, parents):
        if isinstance(tree, int):
            return tree
        a, b = (parent_map(child, parents) for child in tree)
        parents[a] = b
        return b

    target = []
    for n in range(3, 10):
        for tree in trees(0, n):
            parents = {}
            parent_map(tree, parents)
            if n == 4:
                target.append(str(int(parents[0] == 1)))
            for i in range(n-2):
                v = i
                while v < n-2:
                    v = parents[v]
                word = [1]*i + [0]*(n-2-i) + [1, 2]
                check((lookup_evaluate(tree, word) == 2) == (v == n-2),
                      "last-child ancestry")
    check("".join(target) == "00101" and "00101" not in signatures, "ancestry bit")


def replay_twelve():
    # Independent recursive enumeration and scalar phase oracle. The Rust
    # search works on compressed bitsets and stores only the preorder words.
    path = POLICIES.with_name("ternary_policy_12.txt")
    codes = iter(map(int, path.read_text(encoding="ascii").split()))
    counts = [0] * 17

    def visit(family, depth):
        if len(family) == 1:
            counts[depth] += 1
            return
        check(depth < 16, "twelve-leaf path exceeds its depth")
        word = decode_word(next(codes, None), 12)
        groups = {1: [], 2: []}
        for tree in family:
            groups[evaluate(tree, word)].append(tree)
        check(all(groups.values()), "constant twelve-leaf question")
        for group in groups.values():
            visit(group, depth + 1)

    visit(trees(0, 12), 0)
    check(next(codes, None) is None, "unused twelve-leaf suffix")
    check(counts == [0] * 15 + [6750, 52036], "twelve-leaf depth counts")


def replay():
    replay_twelve()
    check_literature_and_ancestry()
    five_leaf_example()
    terminals, terminal_costs = load_policies()
    check(terminal_costs == {5: 4, 8: 9}, "terminal depths")
    costs = root_costs(BASE, terminal_costs)
    lengths, mass = induction_certificate(costs, SMALL, BASE, 43, 20)
    read = split_reader(costs, lengths, BASE)
    recovered = total_calls = 0

    for n in range(1, 12):
        family = trees(0, n)
        count = comb(2*n-2, n-1)//n
        check(len(family) == count, "Catalan count")
        lower = (count-1).bit_length()
        worst = 0
        for tree in family:
            expected = {}
            tree_splits(tree, expected)
            calls = 0

            def oracle(word):
                nonlocal calls
                calls += 1
                return lookup_evaluate(tree, word)

            check(reconstruct(n, oracle, read, terminals) == expected, "wrong tree")
            worst = max(worst, calls)
            total_calls += calls
        check(worst == costs[n] == lower, f"exactness at n={n}")
        recovered += count

    decoded = 0
    for n in (BASE-1, BASE, BASE+1, BASE+2, 2*BASE+1):
        for j in range(1, n):
            calls = 0

            def at_most(t):
                nonlocal calls
                calls += 1
                return j <= t

            check(read(n, at_most) == j, "wrong split")
            k = min(j, n-j)
            cap = (costs[n]-costs[j]-costs[n-j] if n <= BASE else
                   1+(lengths[k] if k < SMALL else (k*k).bit_length()))
            check(calls <= cap, "wrong split budget")
            decoded += 1
    print(f"PASS_EXACT: {recovered} trees, {total_calls} global queries, "
          f"{decoded} split decodings, Kraft prefix {mass}, H(2560)={costs[BASE]}")


if __name__ == "__main__":
    replay()
