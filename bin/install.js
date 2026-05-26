#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const os = require('os');

const SKILL_NAME = 'copywriting-frameworks';
const SOURCE = path.resolve(__dirname, '..', 'skill');

const TARGETS = {
  claude: path.join(os.homedir(), '.claude', 'skills', SKILL_NAME),
  codex: path.join(os.homedir(), '.codex', 'skills', SKILL_NAME),
  project: path.join(process.cwd(), '.claude', 'skills', SKILL_NAME),
  'project-agents': path.join(process.cwd(), '.agents', 'skills', SKILL_NAME),
};

function usage() {
  console.log(`copywriting-frameworks-skill installer

Usage:
  npx github:zjohnzin/copywriting-frameworks-skill                       (default: claude + codex)
  npx github:zjohnzin/copywriting-frameworks-skill install [target...]
  npx github:zjohnzin/copywriting-frameworks-skill uninstall [target...]
  npx github:zjohnzin/copywriting-frameworks-skill list

Targets:
  claude          ~/.claude/skills/${SKILL_NAME}/         (global Claude Code)
  codex           ~/.codex/skills/${SKILL_NAME}/          (global Codex CLI)
  project         ./.claude/skills/${SKILL_NAME}/         (current project, Claude)
  project-agents  ./.agents/skills/${SKILL_NAME}/         (current project, .agents layout)
  all             every target above

Examples:
  npx github:zjohnzin/copywriting-frameworks-skill                       # install globally
  npx github:zjohnzin/copywriting-frameworks-skill install project       # install in current repo
  npx github:zjohnzin/copywriting-frameworks-skill install all
  npx github:zjohnzin/copywriting-frameworks-skill uninstall claude
`);
}

function copyDir(src, dst) {
  fs.mkdirSync(dst, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dst, entry.name);
    if (entry.isDirectory()) copyDir(s, d);
    else fs.copyFileSync(s, d);
  }
}

function resolveTargets(args) {
  if (args.length === 0) return ['claude', 'codex'];
  if (args.includes('all')) return Object.keys(TARGETS);
  const unknown = args.filter((a) => !TARGETS[a]);
  if (unknown.length) {
    console.error(`Unknown target(s): ${unknown.join(', ')}`);
    console.error(`Valid: ${Object.keys(TARGETS).join(', ')}, all`);
    process.exit(1);
  }
  return args;
}

function install(targets) {
  if (!fs.existsSync(SOURCE)) {
    console.error(`Source skill folder not found: ${SOURCE}`);
    process.exit(1);
  }
  for (const t of targets) {
    const dst = TARGETS[t];
    if (fs.existsSync(dst)) {
      console.log(`[overwrite] ${dst}`);
      fs.rmSync(dst, { recursive: true, force: true });
    } else {
      console.log(`[install]   ${dst}`);
    }
    copyDir(SOURCE, dst);
  }
  console.log(`\nDone. Skill "${SKILL_NAME}" installed to ${targets.length} location(s).`);
}

function uninstall(targets) {
  let removed = 0;
  for (const t of targets) {
    const dst = TARGETS[t];
    if (fs.existsSync(dst)) {
      console.log(`[remove] ${dst}`);
      fs.rmSync(dst, { recursive: true, force: true });
      removed++;
    } else {
      console.log(`[skip]   ${dst} (not installed)`);
    }
  }
  console.log(`\nRemoved ${removed} install(s).`);
}

function list() {
  console.log(`Skill: ${SKILL_NAME}\n`);
  for (const [name, dst] of Object.entries(TARGETS)) {
    const status = fs.existsSync(dst) ? 'installed' : 'not installed';
    console.log(`  ${name.padEnd(16)} ${status.padEnd(15)} ${dst}`);
  }
}

const [cmd, ...rest] = process.argv.slice(2);

switch (cmd) {
  case undefined:
  case 'install':
    install(resolveTargets(rest));
    break;
  case 'uninstall':
  case 'remove':
    uninstall(resolveTargets(rest.length ? rest : ['claude', 'codex']));
    break;
  case 'list':
  case 'status':
    list();
    break;
  case '-h':
  case '--help':
  case 'help':
    usage();
    break;
  default:
    console.error(`Unknown command: ${cmd}\n`);
    usage();
    process.exit(1);
}
