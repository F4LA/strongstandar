#!/usr/bin/env python3
"""Remove the seasonal "Shred the New Year" theme from the 21-Day Challenge pages.

Run from the repo root on or after 2027-01-05. Safe to run twice.
Only names and headlines change. The 5-10 lbs claim, its disclaimer, dates,
prices, forms and checkout links are left exactly as they are.
"""
import glob
import sys

NAME = 'Shred the New Year 21-Day Challenge'
OLD_NAME = 'Lean &amp; Strong 21-Day Challenge'
C = '21-day-challenge/'

# Headlines that are not just the plain challenge name: (file, themed, normal)
SPECIAL = [
    (C + 'index.html',
     'Shred the New Year: Lose 5–10 lbs of Fat<br class="desktop-br">\n        and Get Noticeably Stronger in 21 Days,',
     'Lose 5–10 lbs of Fat and Get<br class="desktop-br">\n        Noticeably Stronger in 21 Days,'),
    (C + 'waitlist/index.html', '      Shred the New Year\n', '      The Lean &amp; Strong\n'),
    ('freebies/21dc-offer/index.html', '<h3>Shred the New Year<br>', '<h3>Lean &amp; Strong<br>'),
]
for n in ('97', '147'):
    SPECIAL.append((C + f'checkout-{n}-b/index.html', "One Step Closer to\n", "One Step Closer to Feeling\n"))
    SPECIAL.append((C + f'checkout-{n}-b/index.html', 'Shredding the New Year in 21 Days', 'Lean &amp; Strong in the Next 21 Days'))

files = sorted(glob.glob(C + '**/*.html', recursive=True)) + ['freebies/21dc-offer/index.html']
changed, leftover = [], []
for path in files:
    with open(path, encoding='utf-8', newline='') as f:
        before = f.read()
    text = before
    for target, themed, normal in SPECIAL:
        if target == path:
            text = text.replace(themed, normal)
    text = text.replace(NAME, OLD_NAME)
    if text != before:
        with open(path, 'w', encoding='utf-8', newline='') as f:
            f.write(text)
        changed.append(path)
    low = text.lower()
    if 'shred the new year' in low or 'shredding the new year' in low:
        leftover.append(path)

print(f'Changed {len(changed)} files:', *changed, sep='\n  ')
if leftover:
    print('STILL THEMED, fix by hand:', *leftover, sep='\n  ')
    sys.exit(1)
