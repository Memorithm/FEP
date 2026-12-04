#!/usr/bin/env python3
"""Exact certificate and end-to-end checks for ternary root-split reconstruction."""
from bisect import bisect_left
from fractions import Fraction
from functools import cache
from math import comb

SMALL = 1024
BASE = 2 * SMALL


def check(condition, message):
    if not condition:
        raise ValueError(message)


def pack(weights):
    """Align the next dyadic interval of width 2**weight at its earliest start."""
    end = 0
    for weight in weights:
        width = 1 << weight
        end = ((end + width - 1) >> weight << weight) + width
    return (end - 1).bit_length()


def root_costs(limit, terminal_costs=None):
    terminal_costs = terminal_costs or {}
    costs = [0, 0]
    for n in range(2, limit + 1):
        split_cost = pack(costs[j] + costs[n-j] for j in range(1, n))
        costs.append(min(split_cost, terminal_costs.get(n, split_cost)))
    return costs


def induction_certificate(costs, small=SMALL, base=BASE, numerator=23, denominator=10):
    check(base >= 2 * small and len(costs) > base, "induction table size")
    power = 2 * denominator
    for n in range(1, small):
        check(denominator * costs[n] <= numerator * n, f"small size {n}")
    for n in range(small, base + 1):
        check((1 << (denominator * (costs[n] + 4))) * n**power <= 1 << (numerator*n),
              f"base of strengthened induction at {n}")

    # For larger trees the first question selects a half. These are the
    # remaining code lengths for the size k of the smaller child.
    lengths = [0] * small
    for k in range(1, small):
        length = (k*k).bit_length()
        budget = (1 << (numerator*k)) * (base-k)**power
        while length >= 1 and (1 << (denominator*(costs[k]+1+length))) * base**power > budget:
            length -= 1
        check(length >= 1, f"no code length at {k}")
        lengths[k] = length
    for k in range(small-2, 0, -1):
        lengths[k] = min(lengths[k], lengths[k+1])

    mass = sum(Fraction(1, 1 << length) for length in lengths[1:])
    check(lengths[-1] <= (small**2).bit_length(), "small/large code order")
    check(mass + Fraction(1, small-1) <= 1, "Kraft bound including infinite tail")
    return lengths, mass


def reference_costs(limit):
    """Independent Bellman oracle. Try every threshold in each interval."""
    costs = [0, 0]
    for n in range(2, limit+1):
        @cache
        def value(left, right):
            if left == right:
                return costs[left] + costs[n-left]
            return 1 + min(max(value(left, t), value(t+1, right))
                           for t in range(left, right))
        costs.append(value(1, n-1))
        value.cache_clear()
    return costs


def ordered_codes(lengths):
    """Leftmost packing at a common depth, in increasing label order."""
    depth = max(lengths)
    end = 0
    starts = []
    for length in lengths:
        width = 1 << (depth-length)
        start = ((end+width-1)//width)*width
        starts.append(start)
        end = start+width
    check(end <= 1 << depth, "ordered code overflow")
    return starts, depth


def decode(starts, depth, is_at_most):
    """Strip unary vertices. Each genuine branch is one threshold comparison."""
    first, last = 0, len(starts)
    while last-first > 1:
        depth -= 1
        boundary = ((starts[first] >> depth) | 1) << depth
        middle = bisect_left(starts, boundary, first, last)
        if first < middle < last:
            if is_at_most(middle):
                last = middle
            else:
                first = middle
    return first+1


def split_reader(costs, lengths, base=BASE):
    @cache
    def code(n, upper_half=False):
        if n <= base:
            return ordered_codes([costs[n]-costs[j]-costs[n-j] for j in range(1,n)])
        largest = (n-1)//2 if upper_half else n//2
        return ordered_codes([lengths[k] if k < len(lengths) else (k*k).bit_length()
                              for k in range(1, largest+1)])

    def read(n, at_most):
        if n <= base:
            return decode(*code(n), at_most)
        if at_most(n//2):
            return decode(*code(n), at_most)
        # k=n-j on the upper side. k<=t iff j>n-t-1.
        return n-decode(*code(n, True), lambda t: not at_most(n-t-1))
    return read


def ask_local(n, left, local_word, ancestors, oracle):
    """Report the local ternary answer using a single whole-tree evaluation."""
    word = [1] * n
    word[left:left+len(local_word)] = local_word
    active_leaf = local_word[-1]
    check(active_leaf in (0, 2), "local query must have an active last leaf")
    yes, no = 1, active_leaf
    for sibling_left, sibling_right, target_is_left in reversed(ancestors):
        if target_is_left:
            active = no if yes == 1 else yes
            opposite = 2-active
            word[sibling_left:sibling_right] = [opposite]*(sibling_right-sibling_left)
            yes, no = (opposite if yes == 1 else 1), (opposite if no == 1 else 1)
    answer = oracle(word)
    check(answer in (yes,no), "unexpected ternary oracle value")
    return 1 if answer == yes else active_leaf


def reconstruct(n, oracle, read, terminals=None):
    """Return all internal splits by interval, with explicit traversal stack."""
    pending = [(0,n,())]
    splits = {}
    while pending:
        left, right, ancestors = pending.pop()
        if right-left == 1:
            continue
        size = right - left

        def local(word):
            return ask_local(n, left, word, ancestors, oracle)

        if terminals is not None and size in terminals:
            splits.update(terminals[size](left, local))
            continue

        def at_most(t):
            return local([0]*t + [2]*(size-t)) == 1

        cut = left + read(size, at_most)
        splits[left,right] = cut
        pending.append((left,cut,ancestors+((cut,right,True),)))
        pending.append((cut,right,ancestors+((left,cut,False),)))
    return splits


@cache
def trees(left, right):
    if right-left == 1:
        return (left,)
    return tuple((a,b) for cut in range(left+1,right)
                 for a in trees(left,cut) for b in trees(cut,right))


def evaluate(tree, word):
    if isinstance(tree,int):
        return word[tree]
    a,b = (evaluate(branch,word) for branch in tree)
    return a + (b>a) - (b<a)


def tree_splits(tree, output):
    if isinstance(tree,int):
        return tree,tree+1
    left,cut = tree_splits(tree[0],output)
    _,right = tree_splits(tree[1],output)
    output[left,right] = cut
    return left,right


def verify():
    costs = root_costs(BASE)
    lengths,mass = induction_certificate(costs)
    check(costs[:49] == reference_costs(48), "independent minimax recurrence")
    read = split_reader(costs,lengths)
    recovered = queries = 0
    for n in range(1,10):
        family = trees(0,n)
        check(len(family) == comb(2*n-2,n-1)//n, "Catalan count")
        for tree in family:
            actual = {}
            tree_splits(tree,actual)
            calls = 0
            def oracle(word):
                nonlocal calls
                calls += 1
                return evaluate(tree,word)
            check(reconstruct(n,oracle,read) == actual, "incorrect reconstruction")
            check(calls <= costs[n], "finite reconstruction budget")
            queries += calls
            recovered += 1

    large_cuts = 0
    for n in (BASE,BASE+1,BASE+2,3073,4096):
        for j in range(1,n):
            calls = 0
            def threshold(t):
                nonlocal calls
                calls += 1
                return j <= t
            check(read(n,threshold) == j, "wrong decoded split")
            k = min(j,n-j)
            cap = (costs[n]-costs[j]-costs[n-j] if n <= BASE else
                   1+(lengths[k] if k < SMALL else (k*k).bit_length()))
            check(calls <= cap, "split code exceeds budget")
            large_cuts += 1
    print(f"PASS_EXACT: {recovered} trees, {queries} global queries, "
          f"{large_cuts} split decodings, Kraft prefix {mass}, H(2048)={costs[BASE]}")


if __name__ == "__main__":
    verify()
