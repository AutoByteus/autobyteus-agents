# <Name>

An AutoByteus application for <who it is for, and what they do with it, in one line>.

What an application can do and how: `README.md`, `node_modules/@autobyteus/application-devkit/README.md` and the [application guide](https://raw.githubusercontent.com/AutoByteus/autobyteus-workspace/personal/docs/custom-application-development.md).

- **The person this app belongs to doesn't program and uses it every day.** Their AutoByteus runs the build in this folder's `dist/`. Work in a worktree beside this folder, and try the app with `npm run dev -- --no-open`, which has data of its own. Don't run `install:app` or `dev:studio`: the App Builder puts each delivered version into their AutoByteus.
- **What they have entered stays.** Every version opens the database of the one before it: add a migration, and never change one that was delivered.
- **Questions for them go to the App Builder,** the agent that delegated the Task: nobody reads your conversations. The person has left it the decisions they can't judge, so its answer to one counts as their approval; where it asked them, it gives their own words.
- **`origin` is a bare repository on this computer.** A delivery ends when `main` is pushed there and this folder is on it. There is no pull request and no release.
- **The person is signed in to <runtimes>.** The app's agents run on one of them.
