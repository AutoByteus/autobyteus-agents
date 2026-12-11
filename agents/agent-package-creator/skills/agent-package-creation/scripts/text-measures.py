#!/usr/bin/env python3
"""Measure a package's text for the writing anti-patterns.

usage: text-measures.py PATH... [--before YYYY-MM-DD] [--outputs GLOB] [--traces DIR]

  PATH            Markdown files or folders of a package (symbolic links are followed; each file is measured once)
  --before DATE   also count each file's lines last changed before DATE (git blame): old text no fix has touched
  --outputs GLOB  real outputs written from a template (for example 'tickets/done/*/design-spec.md'): for each
                  '##'/'###' section, how many outputs have it and how many leave it empty or 'N/A'
  --traces DIR    AutoByteus run memory (the node's memory folder, or its agent_teams folder): for each
                  measured file name, how many runs' tool calls opened it

Prints one line per file: KB, lines, words, jargon words per 100 words, and counts of negations, hedges,
invented rule names and "Mandatory" labels (each a lead to judge, not a verdict), plus old lines. Jargon is a fixed list of
abstract words; compare a file with the package's own plain files, not with a fixed limit.
"""
import argparse, glob, json, os, re, subprocess, sys, time, collections

JARGON = re.compile(r'\b(canonical|authoritative|authorit(?:y|ies)|material(?:ly)?|durable|applicable|explicit(?:ly)?|'
                    r'proportionate|proportional|posture|artifacts?|cumulative|truthful(?:ly)?|governing|substantive|'
                    r'actionable|holistic|comprehensive|leverage|robust|seamless(?:ly)?)\b', re.I)
NEG = re.compile(r"\b(not|never|do not|don't|rather than|instead of)\b", re.I)
HEDGE = re.compile(r'\b(as appropriate|where applicable|when applicable|when relevant|if relevant|as needed|materially|proportionate(?:ly)?|if useful|where useful|as necessary)\b', re.I)
RULE = re.compile(r'`[^`]*\b(?:Rule|Gate|Guardrail|Check)`|\b[A-Z][\w-]*(?: [A-Z][\w-]*)+ (?:Rule|Gate|Guardrail)\b|\(mandatory\)')
MAND = re.compile(r'\(Mandatory[^)]*\)')
NA = re.compile(r'^\s*(?:[-*|`]\s*)*(?:n/?a|not applicable|none|no change|not needed|-+)\b', re.I)


def files_of(paths):
    seen, out = set(), []
    for p in paths:
        cands = [p] if os.path.isfile(p) else sorted(glob.glob(os.path.join(p, '**', '*.md'), recursive=True))
        for f in cands:
            real = os.path.realpath(f)
            if real not in seen:
                seen.add(real); out.append(f)
    return out


def old_lines(path, before):
    real = os.path.realpath(path)
    top = subprocess.run(['git', '-C', os.path.dirname(real), 'rev-parse', '--show-toplevel'],
                         capture_output=True, text=True).stdout.strip()
    if not top:
        return None
    out = subprocess.run(['git', '-C', top, 'blame', '--line-porcelain', os.path.relpath(real, top)],
                         capture_output=True, text=True).stdout
    cut = time.mktime(time.strptime(before, '%Y-%m-%d')); times, cur, old = {}, None, 0
    for line in out.splitlines():
        m = re.match(r'^([0-9a-f]{40}) ', line)
        if m:
            cur = m.group(1); continue
        if line.startswith('author-time '):
            times[cur] = int(line.split()[1])
        elif line.startswith('\t') and times.get(cur, 0) < cut:
            old += 1
    return old


def sections(text):
    parts = re.split(r'^(#{2,3} .+)$', text, flags=re.M)
    for i in range(1, len(parts), 2):
        yield re.sub(r'\s*\(.*?\)\s*$', '', parts[i].lstrip('#').strip()), parts[i + 1].strip()


def main():
    ap = argparse.ArgumentParser(add_help=False)
    ap.add_argument('paths', nargs='*'); ap.add_argument('--before'); ap.add_argument('--outputs'); ap.add_argument('--traces')
    ap.add_argument('-h', '--help', action='store_true')
    a = ap.parse_args()
    if a.help or not (a.paths or a.outputs):
        print(__doc__); return
    files = files_of(a.paths)
    for f in files:
        t = open(f, encoding='utf-8', errors='ignore').read(); words = len(re.findall(r'\w+', t))
        line = (f'{f}  {len(t.encode()) / 1024:.1f} KB  {t.count(chr(10))} lines  {words} words  '
                f'jargon {100 * len(JARGON.findall(t)) / max(words, 1):.1f}/100w  negations {len(NEG.findall(t))}  '
                f'hedges {len(HEDGE.findall(t))}  rule-names {len(RULE.findall(t))}  mandatory {len(MAND.findall(t))}')
        if a.before:
            o = old_lines(f, a.before)
            line += f'  lines older than {a.before}: {o}' if o is not None else '  (not in git)'
        print(line)
    if a.outputs:
        docs = glob.glob(a.outputs, recursive=True); have, empty = collections.Counter(), collections.Counter()
        for d in docs:
            for h, body in sections(open(d, encoding='utf-8', errors='ignore').read()):
                have[h] += 1
                if not body or (len(body) < 220 and NA.search(body)):
                    empty[h] += 1
        print(f'\n{len(docs)} outputs; section: present, empty or N/A')
        for h, n in have.most_common():
            print(f'  {n:4} {empty[h]:4} ({100 * empty[h] // n:3}%)  {h}')
    if a.traces:
        names = sorted({os.path.basename(f) for f in files}); runs = collections.Counter(); total = 0
        for tr in glob.glob(os.path.join(a.traces, '**', 'raw_traces_active.jsonl'), recursive=True):
            total += 1; opened = set()
            for l in open(tr, encoding='utf-8', errors='ignore'):
                if '"tool_call"' not in l:
                    continue
                for n in names:
                    if n in l:
                        opened.add(n)
            for n in opened:
                runs[n] += 1
        print(f'\n{total} runs; runs whose tool calls opened each file')
        for n in names:
            print(f'  {runs[n]:5}  {n}')


if __name__ == '__main__':
    main()
