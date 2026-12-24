#!/bin/bash
# copy-test-app.sh <new folder> [<app>] : a copy of the installed macOS app with its own bundle ID, for test instances.
# Prints the path to give to `isolated-app start --app`. When a step fails, it shows the error and removes the copy.
set -euo pipefail
folder=${1:?usage: copy-test-app.sh <new folder> [<app>]}
source=${2:-/Applications/AutoByteus.app}
copy="$folder/AutoByteusTest.app"
[ ! -e "$copy" ] || { echo "$copy exists already" >&2; exit 1; }
mkdir -p "$folder"
rights=$(mktemp)
log=$(mktemp)
finish() {
  code=$?
  if [ $code -ne 0 ]; then cat "$log" >&2; rm -rf "$copy"; echo "no copy made" >&2; fi
  rm -f "$rights" "$log"
}
trap finish EXIT
cp -Rc "$source" "$copy"
# CFBundleName stays: the app finds its helper programs by it.
/usr/libexec/PlistBuddy -c "Set :CFBundleIdentifier com.autobyteus.test-copy" \
  -c "Set :CFBundleDisplayName AutoByteus Test" "$copy/Contents/Info.plist"
codesign -d --entitlements ":$rights" "$source" 2>"$log"
codesign --force --sign - --entitlements "$rights" "$copy" 2>"$log"
codesign --verify "$copy" 2>"$log"
echo "$copy"
