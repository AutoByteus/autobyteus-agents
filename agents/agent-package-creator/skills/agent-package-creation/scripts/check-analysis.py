#!/usr/bin/env python3
"""Stop an agent from committing a package change that its analysis does not cover.

  check-analysis.py --staged

Tell it where the branch's analysis is, once per branch:
  git config branch.<branch>.packageAnalysis /absolute/path/agent-package-analysis.md
  git config branch.<branch>.packageAnalysis small      (a small change, as agent-package-creation defines it)

When files under agents/, agent-teams/ or agent-orgs/ are staged, the analysis must name each of them and must have
changed since the branch's last commit to these folders. A file the branch has committed before must be named in the
newest round, or under `## Final check` when the edit changes no meaning or is a further step of the plan. A name is
the path, its last two parts or more, a folder ending in / with two parts or more, or the bare file name when no other
file has it. `small` is refused when package files are added, removed or renamed. It cannot see a rule change marked as
small.

People who commit by hand are not checked: it runs only in an agent's session (CLAUDECODE, AI_AGENT, CODEX_* or
AUTOBYTEUS_* in the environment). Commits that finish a merge or rebase are not checked either. Exits 1 with the reason when the commit has to wait.
"""
import os
import re
import subprocess
import sys

FOLDERS = ('agents', 'agent-teams', 'agent-orgs')
NEXT = ('Under "## Final check" goes a line for an edit that changes no meaning (a typo, a broken link, wording), or for a '
        'further step of the plan, with what the last commit\'s checks showed. Any other edit needs a new round of '
        'agent-package-quality-check.')


def git(*args):
    r = subprocess.run(['git', *args], capture_output=True, text=True)
    return r.stdout.strip() if r.returncode == 0 else ''


def stop(reason):
    print(f'check-analysis: {reason}\n{NEXT}', file=sys.stderr)
    sys.exit(1)


def newest_round(text):
    """The last '## Round N' section (the whole analysis when there is only the first round) and '## Final check'."""
    parts = re.split(r'^(?=## )', text, flags=re.M)
    rounds = [i for i, p in enumerate(parts) if re.match(r'## Round \d+', p)]
    if not rounds:
        return text
    return parts[rounds[-1]] + ''.join(p for p in parts if p.startswith('## Final check'))


def named(path, text):
    parts = path.split('/')
    names = ['/'.join(parts[i:]) for i in range(len(parts) - 1)]
    same = [f for f in git('ls-files').splitlines() if f.rsplit('/', 1)[-1] == parts[-1]]
    if len(same) < 2:
        names.append(parts[-1])
    names += ['/'.join(parts[i:j]) + '/' for j in range(2, len(parts)) for i in range(j - 1)]
    return any(re.search(r'(?<![\w./-])' + re.escape(n) + (r'(?=[`\s,;)]|$)' if n.endswith('/') else r'(?![\w-])'), text)
               for n in names)


def own_commits():
    """The branch's own commits to the package folders: the author time of the last (a rebase keeps it; 0 when there
    is none) and the files they touched."""
    for base in ('origin/HEAD', 'origin/main', 'origin/master', 'main', 'master'):
        fork = git('merge-base', 'HEAD', base)
        if fork:
            own = [f'{fork}..HEAD', '--no-merges', '--', *FOLDERS]
            when = git('log', '-1', '--format=%at', *own)
            return int(when or 0), set(git('log', '--name-only', '--format=', *own).splitlines())
    return 0, set()


def merging():
    """A merge or rebase brings in changes that were already committed."""
    return any(os.path.exists(git('rev-parse', '--git-path', f)) for f in ('MERGE_HEAD', 'rebase-merge', 'rebase-apply'))


def main():
    if sys.argv[1:] != ['--staged']:
        sys.exit(__doc__)
    if not any(k in ('CLAUDECODE', 'AI_AGENT') or k.startswith(('CODEX_', 'AUTOBYTEUS_')) for k in os.environ) or merging():
        return
    rows = [r.split('\t') for r in git('diff', '--cached', '--name-status', '-M').splitlines()]
    rows = [r for r in rows if r[-1].split('/')[0] in FOLDERS]
    if not rows:
        return
    branch = git('branch', '--show-current')
    where = git('config', '--get', f'branch.{branch}.packageAnalysis') if branch else ''
    if not where:
        stop(f'no analysis is set for branch "{branch}". Set it with\n'
             f'  git config branch.{branch}.packageAnalysis <absolute path of agent-package-analysis.md, or small>')
    if where == 'small':
        moved = [r[-1] for r in rows if r[0][0] != 'M']
        if moved:
            stop('a small change adds, removes or renames no package file: ' + ', '.join(moved))
        return
    path = os.path.expanduser(where)
    if not os.path.isfile(path):
        stop(f'the analysis is not at {where}')
    when, before = own_commits()
    if int(os.path.getmtime(path)) <= when:
        stop('the analysis has not changed since the last package commit on this branch '
             '(a change saved in the same second as the commit does not count: save it again)')
    text = open(path, encoding='utf-8').read()
    missing = [r[-1] + (' (committed before: name it in the newest round)' if r[-1] in before else '')
               for r in rows if not named(r[-1], newest_round(text) if r[-1] in before else text)]
    if missing:
        stop('the analysis does not name:\n  ' + '\n  '.join(missing))


if __name__ == '__main__':
    main()
