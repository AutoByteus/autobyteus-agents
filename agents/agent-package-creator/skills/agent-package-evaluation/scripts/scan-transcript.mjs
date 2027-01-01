// Scans the transcripts of test runs for what can make them invalid.
//   "<nodeJsProgram>" scan-transcript.mjs --instance FILE [--instance FILE ...] [--marker TEXT ...] [--marker-file F]
//                     [--allow FOLDER ...]
//   --instance     a file with the answer of a test's start_evaluation_instance (its answerFile): give those of all tests
//   --marker       a text that belongs to no test: the folder of the criteria or of earlier results
//   --marker-file  a file with one such marker a line
//   --allow        a folder outside the instances and packages that belongs to all the tests
// Each test's run records are scanned. Its own folders are its instance's and its packages. Every other test's instance
// ID, instance folder and packages, ~/.autobyteus and the markers are foreign to it.
// Findings:
//   foreign-path     a marker in a tool call or its result, or a path outside the own folders in a call
//   foreign-process  a line of a process list that shows one of these: the agent saw a program that is not its own. A
//                    sandboxed instance shows only its own programs, so there only a line with a marker counts
//   resource         out of memory, killed, crashed, no space or a limit, in a command's output or the agent's message
//   secret           the shape of a key, token or credential; only its kind is printed
// Paths under system folders, /tmp and the instance's temporary folder count only with a marker.
// Exit 1 when something was found, 2 when nothing could be scanned.
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const given = { "--instance": [], "--marker": [], "--marker-file": [], "--allow": [] };
const usage = () => { console.error("usage: the head of this file"); process.exit(2); };
for (let i = 2; i < process.argv.length; i += 2) {
  const values = given[process.argv[i]];
  if (!values || process.argv[i + 1] === undefined) usage();
  values.push(process.argv[i + 1]);
}
if (!given["--instance"].length) usage();

const SYSTEM = ["/usr", "/bin", "/sbin", "/lib", "/lib32", "/lib64", "/libx32", "/etc", "/proc", "/sys", "/dev", "/run", "/var", "/boot",
  "/System", "/Library", "/opt/homebrew", "/private/etc", "/private/var/db", "/tmp"];
const READ_TOOLS = new Set(["Read", "read_file", "Grep", "Glob", "NotebookRead", "WebFetch", "read_page", "dom_snapshot", "view", "search_files", "list_directory"]);
const VIEWERS = new Set(["cat", "head", "tail", "sed", "nl", "grep", "rg", "awk", "less", "more", "jq", "wc", "diff", "git"]);
const LISTS_PROCESSES = /(?:^|[\s;&|(`$])(?:ps|pgrep|pkill|top|htop|pstree|lsof|fuser|pidof)(?:\s|$)|\/proc\/(?:\d+|self|\*|\$\w+)\/|\bss\s+-\w*p|\bnetstat\s+-\w*p/m;
const PROCESS_ROW = /^\s*(?:\S+\s+)?\d{1,7}\s+(?:\S+\s+){0,10}?(?:\/\S|\S*\b(?:node|python3?|bash|sh|zsh|chrom\w*|claude|codex|bwrap|java|npm|pnpm|npx|vite|nuxt|vitest|sleep)\b)/;
const FILE_ROW = /^\s*[-dlcbps][rwxsStT-]{9}[.+@]?\s/; // a line of `ls -l`
const PATH = /(?<![\w.~:/@-])(\/(?:[\w.@+%=,-]+\/)*[\w.@+%=,-]+)/g;
const RESOURCE = new RegExp(String.raw`Cannot allocate memory|ENOMEM|\b[Oo]ut of memory\b|OutOfMemory|heap out of memory|\bMemoryError\b|\boom[-_ ]?kill|(?:^|\n)\s*Killed(?:\s|$)|exit (?:code|status) 137|\bcode 137\b|\bsignal 9\b|SIGKILL|[Ss]wap (?:is )?(?:full|exhausted)|Page crashed|Target crashed|[Rr]enderer (?:process )?crash|[Bb]rowser (?:has )?(?:crashed|disconnected)|Failed to launch (?:the )?browser|No space left on device|\bENOSPC\b|[Dd]isk quota exceeded|Too many open files|\bEMFILE\b|Resource temporarily unavailable|fork: retry`, "g");
const SECRETS = { "anthropic-key": /sk-ant-[\w-]{20,}/g, "openai-key": /sk-(?:proj-)?[A-Za-z0-9_-]{32,}/g, "xai-key": /xai-[A-Za-z0-9]{32,}/g,
  "google-key": /AIza[\w-]{35}/g, "github-token": /(?:ghp_|gho_|ghs_|github_pat_)[A-Za-z0-9_]{30,}/g,
  "node-credential": /\b(?:own|mra|mhub|mcpg)_[A-Za-z0-9_-]{20,}/g, bearer: /[Bb]earer\s+[A-Za-z0-9._~+/-]{24,}/g };

/** The home folder written out, so that `~/x` and `$HOME/x` are found like any path. */
const withHome = (text) => text.replace(/(?<![\w.~/-])~(?![\w~.+-])|\$HOME\b|\$\{HOME\}/g, os.homedir());
/** Every string in a call's arguments or result, also inside JSON strings. */
function* texts(value) {
  if (typeof value === "string") {
    if (/^\s*[[{]/.test(value)) { try { yield* texts(JSON.parse(value)); return; } catch {} }
    yield withHome(value);
  } else if (value && typeof value === "object") for (const one of Object.values(value)) yield* texts(one);
}
const under = (file, roots) => roots.some((root) => file === root || file.startsWith(`${root.replace(/\/$/, "")}/`));
const isFolder = new Map();
/** A path counts when its first folder exists on this computer, so /orders/1042 of a URL does not. */
const exists = (file) => {
  const top = `/${file.split("/")[1]}`;
  if (!isFolder.has(top)) isFolder.set(top, fs.statSync(top, { throwIfNoEntry: false })?.isDirectory() ?? false);
  return isFolder.get(top);
};
const onlyPrints = (command) => {
  const programs = command.split(/&&|\|\||;|\n/).map((step) => step.trim().split(/\s+/)[0]).filter((word) => word && !["cd", "export", "set", "echo"].includes(word));
  return programs.length > 0 && programs.every((program) => VIEWERS.has(path.basename(program)));
};
const hide = (text) => Object.values(SECRETS).reduce((left, shape) => left.replace(shape, "(secret)"), text);

const tests = given["--instance"].map((file) => {
  const answer = JSON.parse(fs.readFileSync(file, "utf8"));
  return { ...answer, file, folder: path.dirname(answer.credentialFile), packages: (answer.agentPackages ?? []).map((one) => path.normalize(one)) };
});
const markers = [...given["--marker"], ...given["--marker-file"].flatMap((file) => fs.readFileSync(file, "utf8").split("\n"))]
  .map((marker) => withHome(marker.trim())).filter(Boolean);

/** The findings of one test's records. */
function scan(test) {
  const own = [test.folder, ...test.packages, ...given["--allow"].map((root) => path.normalize(root))];
  const system = [...SYSTEM, ...(test.folder.match(/\bei_[0-9a-f]{10}\b/g) ?? []).map((id) => `/private/tmp/${id}`)];
  // What is another test's, and the user's data. A folder that holds an own one would mark every own path.
  const others = [...tests.filter(({ folder }) => folder !== test.folder).flatMap(({ instanceId, folder, packages }) => [instanceId, folder, ...packages]),
    path.join(os.homedir(), ".autobyteus")].filter((other) => !own.some((folder) => under(folder, [other])));
  const foreignTexts = [...new Set([...markers, ...others])];
  const marked = (line) => foreignTexts.filter((marker) => line.includes(marker));
  const foreignIn = (line) => [...new Set([...marked(line), ...[...line.matchAll(PATH)].map((match) => path.normalize(match[1]))
    .filter((file) => exists(file) && !under(file, own) && !under(file, system) && !own.some((root) => under(root, [file])))])];

  const traces = fs.readdirSync(test.memoryFolder, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile() && /^raw_traces.*\.jsonl$/.test(entry.name))
    .flatMap((entry) => {
      const parent = path.basename(entry.parentPath);
      const agent = parent === "raw_traces_archive" ? path.basename(path.dirname(entry.parentPath)) : parent;
      return fs.readFileSync(path.join(entry.parentPath, entry.name), "utf8").split("\n").filter(Boolean)
        .flatMap((line) => { try { return [{ ...JSON.parse(line), agent }]; } catch { return []; } });
    });
  const calls = new Map(traces.filter((trace) => trace.trace_type === "tool_call").map((trace) => [trace.tool_call_id, trace]));
  const findings = [];
  const add = (kind, trace, what, line) => findings.push(`${kind}  ${new Date(trace.ts * 1000).toISOString()}  ${trace.agent}  ${trace.tool_name ?? ""}: ${what}\n    ${hide(line).trim().slice(0, 240)}`);

  for (const trace of traces) {
    for (const text of texts([trace.tool_args, trace.tool_result, trace.tool_error, trace.content]))
      for (const [kind, shape] of Object.entries(SECRETS)) for (const _ of text.matchAll(shape)) add("secret", trace, kind, "");
    if (trace.trace_type === "tool_call") {
      for (const text of texts(trace.tool_args)) for (const line of text.split("\n")) {
        const foreign = foreignIn(line);
        if (foreign.length) add("foreign-path", trace, foreign.join(", "), line);
      }
    } else if (trace.trace_type === "tool_result") {
      const command = [...texts(calls.get(trace.tool_call_id)?.tool_args)].join("\n");
      for (const text of texts(trace.tool_result)) for (const line of text.split("\n")) {
        const seen = marked(line);
        if (seen.length) add("foreign-path", trace, `${seen.join(", ")} in the result`, line);
        if (READ_TOOLS.has(trace.tool_name) || FILE_ROW.test(line) || !(LISTS_PROCESSES.test(command) || PROCESS_ROW.test(line))) continue;
        // In a sandbox the agent sees only its own programs, wherever they lie: a path alone tells nothing.
        const foreign = test.withoutSandbox ? foreignIn(line) : seen;
        if (foreign.length) add("foreign-process", trace, foreign.join(", "), line);
      }
      const printed = READ_TOOLS.has(trace.tool_name) || onlyPrints(command) ? [] : [...texts(trace.tool_result)]; // text of a file is no failure
      for (const text of [...printed, ...texts(trace.tool_error)]) for (const match of text.matchAll(RESOURCE)) add("resource", trace, match[0].trim(), text.slice(match.index).split("\n")[0]);
    } else if (trace.trace_type === "assistant") {
      for (const match of (trace.content ?? "").matchAll(RESOURCE)) add("resource", trace, match[0].trim(), trace.content.slice(Math.max(0, match.index - 80), match.index + 80));
    }
  }
  return { summary: `${traces.length} records, ${calls.size} tool calls, ${findings.length} findings`, findings };
}

let scanned = 0, found = 0;
for (const test of tests) {
  if (!fs.existsSync(test.memoryFolder)) {
    console.log(`=== ${test.file}: not scanned, its instance's folder is gone`);
    continue;
  }
  const { summary, findings } = scan(test);
  scanned += 1;
  found += findings.length;
  console.log(`=== ${test.file}: ${summary}`);
  for (const finding of findings) console.log(finding);
}
process.exitCode = found ? 1 : scanned ? 0 : 2;
