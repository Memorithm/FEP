"""FEP 6.0: |M_K| for even K from conjecture P (rank r <= K-5 = admissible kernels x reachable images, r maps each)
plus the exact counts of ranks >= K-4. Inputs: outputs of even_images.py and even_high_ranks.c. Python 3.10+."""
import sys
from math import comb


def A(k, r):
    h = k-r
    return comb(k, r)-(k*comb(r, h)//r if h <= r else 0)


def main(images_file, high_file):
    J = {}
    for line in open(images_file):
        p = line.split()
        J[int(p[0])] = {int(t.split(':')[0]): int(t.split(':')[1].split('/')[0]) for t in p[1:]}
    for line in open(high_file):
        p = line.split()
        k = int(p[0][2:])
        high = sum(int(t.split(':')[1]) for t in p[1:] if int(t.split(':')[0]) < k)
        m = 1+k+sum(r*A(k, r)*J[k][r] for r in range(2, k-4))+high
        op = 1+k+sum(r*comb(k, r)**2 for r in range(2, k-1))
        print(f'K={k} |M_K|={m} OP_ideal+1={op} ratio={m/op:.4f}')


if __name__ == '__main__':
    main(*sys.argv[1:3])
