# Testing

How this project is tested: which test layers exist and what each proves, how
to run them, the environments, credentials and data they need, and the rules
every test run follows. Read it before planning or running validation. It holds
what is specific to this project; general testing practice is not repeated here.

It holds what every future change's testing follows. A ticket's results,
evidence and coverage lists belong in that ticket's validation report; one
suite's cases and fixtures belong in the test file's header.

Keep each section to what someone testing a change needs; delete a section
that does not apply.

## Setup

What to install and build before any test runs, the toolchain versions that
matter, and the working directory commands run from.

## Test Layers

| Layer | What it proves | Command |
| --- | --- | --- |
|  |  |  |

Name each gated suite (one that needs a real service, key or device) with the
variable or flag that turns it on.

## Fresh-Start Build

How to prove the build the way the release runner runs it: from a fresh clone
with no build output, the release job's install command alone, then its build
commands in the job's order, not the Setup above when Setup builds what the
runner does not have. Then the build-input paths: the files and folders whose
change requires this proof, as paths or patterns a `git diff --name-only` can
be compared with, such as the manifests, the lockfile, build and compiler
configuration, code generation and the release workflow files.

## Choosing The Layer

Which layer proves which kind of change, and what each layer cannot prove, for
example a test with a mocked service does not prove the real service.

## Test Catalog

When the project keeps a test catalog, a document that groups the tests by the
feature they prove: where it is, the command that lists a group's test files
and the check that keeps it true, how to pick groups for a change (the groups
it touches, the groups the catalog names for its kind of change, and a search
for the names it removes or renames), how a new test or a new feature gets its
group and folder, and how to tell that a group no longer holds one feature
(its size alone is no reason), and how to reorganize it. Delete this section
when the project has none.

## Environments, Credentials And Data

Which tests need a database, a service, an account, a key or a running app; how
to get an isolated one (a test-owned database, a test vault, an isolated app
instance); how credentials reach a test without being committed; and what must
never be a test target, such as the user's own data or a production system.

## After A Merge And Whole Suites

What reruns where two changes meet, as the team's reuse rule defines it: the
cheap whole-tree checks to run after every merge (typecheck, build, generated
code), the shared foundations whose change reruns the checks that rely on
them, and where whole suites run (for which changes, at which stage, or once
per release candidate).

## Rules

Rules every test run in this project follows, such as testing a build of the
current source rather than an installed copy, stopping what you started, or
the limits on parallel workers and heavy runs on a shared machine.

## Evidence

Where test output, screenshots and logs go, and what is never committed.
