#!/bin/bash
# test-home.sh <new home folder> <profile> <command ...> : runs the command on macOS with a home folder of its own
# and the user's home folder closed (home-closed.sb, or your copy of it with your own folders added).
# The new folder has links to the logins of claude_agent_sdk and antigravity_cli and nothing else of the user's.
# For another runtime link its login too and open that file in the profile. Remove the folder at the end: a link in
# it goes, its target stays.
set -e
new=$1; profile=$2; shift 2
mkdir -p "$new/Library" "$new/.gemini/antigravity-cli"
ln -sfn "$HOME/Library/Keychains" "$new/Library/Keychains"
ln -sfn "$HOME/.gemini/antigravity-cli/antigravity-oauth-token" "$new/.gemini/antigravity-cli/antigravity-oauth-token"
[ "$(uname)" = Darwin ]
if ! sandbox-exec -p '(version 1)(allow default)' /usr/bin/true 2>/dev/null; then # started inside a sandbox: that one stays in force
  echo "test-home.sh: already in a sandbox, only the home folder is new" >&2; exec env HOME="$new" "$@"
fi
node=$(dirname "$(dirname "$(node -p process.execPath)")")
exec env HOME="$new" sandbox-exec -D HOME="$HOME" -D NODE="$node" -f "$profile" "$@"
