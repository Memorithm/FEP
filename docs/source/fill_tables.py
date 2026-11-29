#!/usr/bin/env python3
"""Insère dans le manuel les tables issues de results/ (σ6 et extrait n = 5).
Usage, depuis la racine du dépôt :
  python3 docs/source/fill_tables.py > /tmp/fep6.html.in
"""
import re
d = {}
for line in open('results/FEP_6.0_spectre_n6.txt'):
    m = re.match(r'n=6 K=(\d+) max=(\d+)', line)
    if m: d[int(m.group(1))] = int(m.group(2))
Ks = sorted(d)
rows = []
for chunk in [Ks[i:i + 12] for i in range(0, len(Ks), 12)]:
    rows.append('<tr><th>$K$</th>' + ''.join(f'<td class="n">{k}</td>' for k in chunk) +
                '</tr><tr><th>$\\sigma_6$</th>' + ''.join(f'<td class="n">{d[k]}</td>' for k in chunk) + '</tr>')
tab = (f'Énumération exhaustive des suites normalisées pour $2\\le K\\le{max(Ks)}$ <span class="badge V">V</span> :</p>'
       '<table>' + ''.join(rows) + '</table><p>')
n5 = [l.strip() for l in open('results/FEP_6.0_spectre_n4_n5.txt') if l.startswith('n=5')]
ex = [l for l in n5 if int(l.split()[1][2:]) in (89, 90, 91, 92)]
s = open('docs/source/FEP_6.0_manuel.src.html').read()
print(s.replace('NSIXTABLE', tab).replace('NFIVEOUT', '\n'.join(ex)), end='')
