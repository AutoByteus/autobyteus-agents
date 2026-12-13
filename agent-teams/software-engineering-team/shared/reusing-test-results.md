# Reusing Test Results

A test result is evidence about one tree: the commit it ran on and the code it
exercised. It stays true until a change reaches that code. The team writes its
results down as it goes (the implementation handoff's Checks Run, the execution
report's Cases, the delivery report), so a later round starts from them and
runs only what a change could have made untrue. Implementation, code review,
API/E2E and delivery follow this file. The project's testing guideline names
the commands, the cheap whole-tree checks, the shared foundations and where
whole suites run.

## Before any later round

Before you run anything on a new commit, take each recorded result that bears
on your work and decide:

- **Still holds:** the files changed since it ran (`git diff --name-only <its
  commit> <yours>`) do not touch the code it exercises, and its evidence lets
  you judge it. Reuse it; do not rerun it to confirm it.
- **Rerun:** a change reached the code it exercises, its result is unclear, or
  its evidence is not enough.

Then add what no record covers yet.

## After a merge or rebase of the base

A merge brings in many files, but both sides were already tested: this
ticket's change by its records, the base by the tickets that delivered it. A
diff from your last commit to the merged one also lists every incoming file,
so do not plan from it alone. What is new is where the two sides meet:

1. The project's cheap whole-tree checks, such as typecheck, build, generated
   code or duplicate-ID checks. They catch two changes that no longer fit.
2. The tests of each file resolved by hand.
3. This ticket's own tests whose code, fixtures or data the base changed.
4. The incoming tests that exercise code this ticket changed.

`git diff --name-only <merge-base> <base>` lists what the base changed for 3;
the ticket's own diff from the merge-base lists what it changed for 4.
Everything else stands. When the base changed a shared foundation the
guideline names, rerun this ticket's own checks that rely on it, not every
suite. Neither the size of the merge nor a version bump is a reason to rerun
more.

**Record the plan once,** where you record your results: the merged commit,
the commit validated before it, the four groups with what each reran and the
result, and what stands. A later stage reads this plan instead of planning
again from the diff.

## Each stage reruns only its own checks

Rerun your own checks that a change reached, and reuse the others' results. A
list of checks another stage asks you to rerun is input to your plan: rerun
those the change reached, and say why the others stand.

## Whole suites

Run a whole suite, such as every unit test of a package or a full end-to-end
suite, where the project's testing guideline places it, for example for a
change to a surface every test depends on. Not to be safe: after a merge, a
broad run mostly finds failures already on the base, and the time it takes
lets the base move again. When the project keeps a test catalog, the groups
picked for the change bound the rerun: run those groups' tests rather than the
whole suite they belong to.

## A failure the change did not cause

When a test fails, run it on the base commit. When it fails there too, it is
not this ticket's: record it as an urgent follow-up
([ticket-scope.md](ticket-scope.md#recording-follow-ups)) with the command and
its output on the base, and continue with your other checks; your result for
the round still comes once, when the round is done. If it keeps an
in-scope acceptance criterion from passing, it is this ticket or a
prerequisite instead, as that file says.

## A busy machine

Never wait in a loop for the machine to become quiet. Run a narrower check now
or do the next step that needs no heavy run, and run the heavy check after.
Follow the guideline's limits on workers and heavy runs.
