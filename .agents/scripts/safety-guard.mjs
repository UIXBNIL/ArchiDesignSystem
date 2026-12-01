import fs from 'node:fs';
import path from 'node:path';

const WORKSPACE_ROOT = '/Users/aziz/Documents/[1] Work/[3] Design System';
const BRAIN_ROOT = '/Users/aziz/.gemini/antigravity/brain';

const FIGMA_MUTATING_TOOLS = new Set([
  'post_comment',
  'delete_comment',
  'use_figma',
  'create_new_file',
  'create_branch',
  'create_session',
  'send_code_to_figma',
  'upload_assets',
  'add_code_connect_map',
  'send_code_connect_mappings',
]);

function respond(decision, reason) {
  const payload = reason ? { decision, reason } : { decision };
  process.stdout.write(JSON.stringify(payload));
}

function normalizePath(targetPath) {
  if (!targetPath) return '';
  if (targetPath.startsWith('~/')) {
    return path.join(process.env.HOME || '/Users/aziz', targetPath.slice(2));
  }
  return path.resolve(targetPath);
}

function isInside(parentDir, targetPath) {
  const rel = path.relative(parentDir, targetPath);
  return rel === '' || (!rel.startsWith('..') && !path.isAbsolute(rel));
}

function checkRunCommand(args) {
  const cmd = String(args.CommandLine || '');
  const bypassSandbox = Boolean(args.BypassSandbox);

  if (/(?:^|[\s;&|])sudo(?:\s|$)/.test(cmd)) {
    return respond('deny', 'Blocked by Archi safety guard: sudo commands are denied.');
  }

  if (
    /\brm\s+(?:[^\n;&|]*\s)?(?:-[a-zA-Z]*[rR][a-zA-Z]*f|-[a-zA-Z]*f[a-zA-Z]*[rR]|--recursive\b[^\n;&|]*--force\b|--force\b[^\n;&|]*--recursive\b)/.test(
      cmd,
    )
  ) {
    return respond('deny', 'Blocked by Archi safety guard: rm -rf is denied.');
  }

  if (
    /\b(?:mkfs(?:\.[a-z0-9]+)?|fdisk|parted|dd\s+if=|diskutil\s+(?:erase\w*|partition\w*|zeroDisk|randomDisk))\b/i.test(
      cmd,
    )
  ) {
    return respond('deny', 'Blocked by Archi safety guard: disk-level destructive commands are denied.');
  }

  if (
    /(?:~|\/Users\/[^/\s]+)\/\.(?:ssh|aws|gnupg)|~\/\.gemini\/config|\/\.gemini\/config|\bid_(?:rsa|ed25519|ecdsa)\b/.test(
      cmd,
    )
  ) {
    return respond('deny', 'Blocked by Archi safety guard: credential and Antigravity config paths are protected.');
  }

  if (bypassSandbox) {
    return respond('force_ask', 'Running outside the terminal sandbox requires explicit confirmation.');
  }

  if (
    /\bgit\s+(?:push\b|reset\s+--hard\b|clean\s+-[a-zA-Z]*f|rebase\b|checkout\s+--\b|branch\s+-D\b)/.test(
      cmd,
    )
  ) {
    return respond('force_ask', 'Destructive or remote-mutating Git operations require explicit confirmation.');
  }

  if (
    /\b(?:npm\s+publish|pnpm\s+publish|yarn\s+publish|firebase\s+deploy|flutter\s+build\s+[^\n]*--release)\b/.test(
      cmd,
    )
  ) {
    return respond('force_ask', 'Production release or publish commands require explicit confirmation.');
  }

  if (/\b(?:chmod|chown)\s+[^\n]*-R\b/.test(cmd)) {
    return respond('force_ask', 'Recursive permission or ownership changes require explicit confirmation.');
  }

  return respond('allow');
}

function checkMcpTool(args) {
  const server = String(args.ServerName || '');
  const tool = String(args.ToolName || '');

  if (server === 'Figma' && tool === 'set_api_key') {
    return respond('deny', 'Modifying Figma API keys via agent is blocked by Archi safety guard.');
  }

  if (server === 'Sanity') {
    return respond('force_ask', 'Sanity MCP is outside the Archi Design System stack and requires confirmation.');
  }

  if (
    (server === 'Figma' || server === 'figma_figma') &&
    (FIGMA_MUTATING_TOOLS.has(tool) || /^(?:create|update|weave|generate)_/.test(tool))
  ) {
    return respond('force_ask', `Mutating Figma MCP tool (${tool}) requires explicit user confirmation.`);
  }

  return respond('allow');
}

function checkFileWrite(args) {
  const rawPath = String(args.Path || '');
  if (!rawPath) {
    return respond('ask', 'Target file path is missing.');
  }

  const resolved = normalizePath(rawPath);
  const home = process.env.HOME || '/Users/aziz';
  const protectedPrefixes = [
    '/System',
    '/usr',
    '/etc',
    path.join(home, '.ssh'),
    path.join(home, '.aws'),
    path.join(home, '.gnupg'),
    path.join(home, '.gemini', 'config'),
  ];

  if (protectedPrefixes.some((prefix) => isInside(prefix, resolved))) {
    return respond('deny', `Blocked by Archi safety guard: protected path (${resolved}).`);
  }

  if (!isInside(WORKSPACE_ROOT, resolved) && !isInside(BRAIN_ROOT, resolved)) {
    return respond('force_ask', `Modifying files outside the Archi workspace (${resolved}) requires confirmation.`);
  }

  return respond('allow');
}

try {
  const rawInput = fs.readFileSync(0, 'utf8');
  const event = JSON.parse(rawInput);
  const toolName = event?.toolCall?.name || '';
  const args = event?.toolCall?.args || {};

  if (toolName === 'run_command') {
    checkRunCommand(args);
  } else if (toolName === 'call_mcp_tool') {
    checkMcpTool(args);
  } else if (toolName === 'write_file' || toolName === 'edit_file') {
    checkFileWrite(args);
  } else {
    respond('allow');
  }
} catch (error) {
  respond('ask', `Archi safety guard could not parse input: ${error instanceof Error ? error.message : String(error)}`);
}
