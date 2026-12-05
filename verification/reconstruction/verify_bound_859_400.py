"""Exact uniform query bound for the ternary FEP reconstruction oracle."""
from fractions import Fraction
from verify_root_split import check, induction_certificate, root_costs


def main():
    costs = root_costs(4096, {5: 4, 8: 9})
    _, mass = induction_certificate(costs, 2048, 4096, 859, 400)
    check(costs[4096] == 8761, "finite endpoint")
    check(mass == Fraction(2035153, 2097152), "prefix mass")
    check(mass + Fraction(1, 2047) < 1, "infinite code")
    print("PASS_EXACT 859/400, prefix mass", mass)


if __name__ == "__main__":
    main()
