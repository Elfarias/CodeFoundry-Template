// Harness Guard — hooks do Claude Code para o CodeFoundry.
//
// Ligado em .claude/settings.json:
//   PreToolUse  -> `node scripts/hook-guard.js pre-tool`
//   PostToolUse -> `node scripts/hook-guard.js post-edit`
//
// O Claude Code envia um JSON pelo stdin (tool_name, tool_input, cwd...).
// PreToolUse: responde com hookSpecificOutput.permissionDecision = "deny" | "ask".
//   Sem saída = segue o fluxo normal de permissões (o guard nunca auto-aprova).
// PostToolUse: formata apenas o arquivo editado; exit 2 devolve o erro ao agente.
//
// Política aplicada (AGENTS.md):
//   - segredos em .env nunca são lidos, copiados, enviados ou alterados  -> deny
//   - operações irreversíveis em massa (rm -rf /, push --force em main,
//     DROP DATABASE, formatar disco, --no-verify)                         -> deny
//   - commit, push, merge, exclusões e descarte de alterações             -> ask (Nível D)

import { execFileSync } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

const ALLOW = { decision: 'allow', reason: '' };
const deny = reason => ({ decision: 'deny', reason });
const ask = reason => ({ decision: 'ask', reason });

/** Combina decisões: deny > ask > allow. */
function strongest(results) {
  return (
    results.find(r => r.decision === 'deny') ?? results.find(r => r.decision === 'ask') ?? ALLOW
  );
}

// ---------------------------------------------------------------------------
// Utilitários de parsing de comandos
// ---------------------------------------------------------------------------

/** Remove corpos de heredoc (bash) e here-strings (PowerShell): são dados, não comandos. */
export function stripHereDocs(command) {
  return command
    .replace(/\r\n/g, '\n')
    .replace(
      /<<-?\s*(['"]?)([A-Za-z_][\w-]*)\1[^\n]*\n[\s\S]*?\n[ \t]*\2[ \t]*(?=\n|$)/g,
      match => match.split('\n')[0]
    )
    .replace(/@(['"])\n[\s\S]*?\n\1@/g, '""');
}

/** Divide em segmentos por ; & | e quebras de linha, respeitando aspas. */
export function splitSegments(command) {
  const segments = [];
  let current = '';
  let quote = null;
  for (const ch of command) {
    if (quote) {
      if (ch === quote) quote = null;
      current += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      current += ch;
    } else if (ch === ';' || ch === '&' || ch === '|' || ch === '\n') {
      if (current.trim()) segments.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  if (current.trim()) segments.push(current.trim());
  return segments;
}

/** Tokeniza um segmento removendo aspas (barra invertida é literal, por causa de paths Windows). */
export function tokenize(segment) {
  const tokens = [];
  let current = '';
  let quote = null;
  let quoted = false;
  for (const ch of segment) {
    if (quote) {
      if (ch === quote) quote = null;
      else current += ch;
    } else if (ch === '"' || ch === "'") {
      quote = ch;
      quoted = true;
    } else if (/\s/.test(ch)) {
      if (current || quoted) tokens.push(current);
      current = '';
      quoted = false;
    } else {
      current += ch;
    }
  }
  if (current || quoted) tokens.push(current);
  return tokens;
}

function commandName(token) {
  return token
    .split(/[\\/]/)
    .pop()
    .toLowerCase()
    .replace(/\.(exe|cmd|bat)$/, '');
}

const PREFIXES = new Set(['sudo', 'env', 'command', 'nohup', 'time', 'call', 'exec']);

function stripPrefixes(tokens) {
  let i = 0;
  while (i < tokens.length && (PREFIXES.has(tokens[i].toLowerCase()) || /^\w+=/.test(tokens[i]))) {
    i++;
  }
  return tokens.slice(i);
}

const isFlag = t => t.startsWith('-') || /^\/[a-z?]$/i.test(t);

// ---------------------------------------------------------------------------
// Regras: segredos
// ---------------------------------------------------------------------------

/** .env, .env.local, .env.production, .env* — mas não .env.example/.sample/.template/.dist. */
export function isEnvPath(value) {
  if (!value) return false;
  const base = String(value)
    .split(/[\\/:]/)
    .pop()
    .replace(/^[>@]+/, ''); // >.env (redirecionamento), @.env (curl -d @arquivo)
  if (!/^\.env([.*].*)?$/i.test(base)) return false;
  return !/\.(example|sample|template|dist)$/i.test(base);
}

const READ_COMMANDS = new Set([
  'cat',
  'type',
  'gc',
  'get-content',
  'more',
  'less',
  'head',
  'tail',
  'bat',
  'nl',
  'sed',
  'awk',
  'grep',
  'egrep',
  'rg',
  'findstr',
  'select-string',
  'sls',
  'cp',
  'copy',
  'copy-item',
  'cpi',
  'mv',
  'move',
  'move-item',
  'mi',
  'scp',
  'rsync',
  'curl',
  'wget',
  'iwr',
  'invoke-webrequest',
  'irm',
  'invoke-restmethod',
  'base64',
  'xxd',
  'od',
  'strings',
  'hexdump',
  'certutil',
  'open',
  'start',
  'start-process',
  'notepad',
  'code',
  'vi',
  'vim',
  'nano',
  'import-csv',
  'tar',
  'zip',
  'compress-archive',
  '7z',
  'git-crypt',
  'gpg',
  'openssl',
  'diff',
  'fc',
  'comm',
  'sort',
  'uniq',
  'cut',
  'tr',
  'wc',
  'jq',
  'yq',
  'dotenv',
]);
const WRITE_COMMANDS = new Set([
  'set-content',
  'sc',
  'add-content',
  'ac',
  'out-file',
  'tee',
  'tee-object',
  'new-item',
  'ni',
  'clear-content',
  'clc',
]);
const GIT_CONTENT_SUBCOMMANDS = new Set([
  'add',
  'show',
  'cat-file',
  'diff',
  'blame',
  'grep',
  'archive',
  'annotate',
  'stash',
]);

function checkSecrets(name, args) {
  const msg =
    'Política de segredos: o conteúdo de arquivos .env não pode ser lido, copiado, enviado ou alterado por agentes.';

  // Redirecionamento para .env (> .env, >> .env, >.env)
  for (let i = 0; i < args.length; i++) {
    if (/^\d?>>?$/.test(args[i]) && isEnvPath(args[i + 1])) return deny(msg);
    if (/^\d?>>?./.test(args[i]) && isEnvPath(args[i].replace(/^\d?>>?/, ''))) return deny(msg);
  }

  if (READ_COMMANDS.has(name) && args.some(isEnvPath)) return deny(msg);

  if (WRITE_COMMANDS.has(name)) {
    const pathFlag = args.findIndex(a => /^-(path|filepath|literalpath)$/i.test(a));
    const target = pathFlag >= 0 ? args[pathFlag + 1] : args.find(a => !isFlag(a));
    if (isEnvPath(target)) return deny(msg);
  }

  if (name === 'git') {
    const { sub } = parseGit(args);
    if (GIT_CONTENT_SUBCOMMANDS.has(sub) && args.some(isEnvPath)) return deny(msg);
  }
  return ALLOW;
}

// ---------------------------------------------------------------------------
// Regras: exclusões
// ---------------------------------------------------------------------------

function isCatastrophicTarget(target) {
  const t = target.trim().toLowerCase().replace(/\\/g, '/');
  if (
    ['/', '/*', '~', '~/', '~/*', '.', './', './*', '..', '../', '*', '.git', './.git'].includes(t)
  ) {
    return true;
  }
  if (/^(\$home|\$\{home\}|\$env:userprofile|%userprofile%|\$env:homedrive)(\/\*?)?$/.test(t)) {
    return true;
  }
  if (/^[a-z]:\/?\*?$/.test(t)) return true; // C:, C:/, C:/*
  if (
    /^\/(bin|boot|dev|etc|home|lib|lib64|opt|root|sbin|srv|usr|var|users|windows)\/?\*?$/.test(t)
  ) {
    return true;
  }
  if (/^[a-z]:\/(windows|users|program files)\/?\*?$/.test(t)) return true;
  return false;
}

const isTempPath = t =>
  /(^|[\\/])(tmp|temp)([\\/]|$)/i.test(t) ||
  /^\$(\{)?(tmpdir|temp|tmp)\b/i.test(t) ||
  /^\$env:te?mp\b/i.test(t) ||
  /scratchpad/i.test(t);

const DELETE_COMMANDS = new Set([
  'rm',
  'rmdir',
  'rd',
  'del',
  'erase',
  'remove-item',
  'ri',
  'unlink',
  'shred',
]);

function checkDeletion(name, args) {
  if (!DELETE_COMMANDS.has(name)) return ALLOW;
  const targets = args.filter(a => !isFlag(a));
  if (targets.some(isCatastrophicTarget)) {
    return deny(`Exclusão bloqueada: alvo crítico (${targets.join(' ')}).`);
  }
  if (targets.length > 0 && targets.every(isTempPath)) return ALLOW;
  const recursive = args.some(
    a =>
      /^-[a-z]*r[a-z]*$/i.test(a) ||
      /^--recursive$/i.test(a) ||
      /^-rec/i.test(a) ||
      /^\/s$/i.test(a)
  );
  return ask(
    `Exclusão${recursive ? ' recursiva' : ''} requer aprovação humana (Nível D): ${targets.join(' ') || '(sem alvo explícito)'}.`
  );
}

// ---------------------------------------------------------------------------
// Regras: Git / GitHub / publicação
// ---------------------------------------------------------------------------

function parseGit(args) {
  let i = 0;
  while (i < args.length && args[i].startsWith('-')) {
    if (['-C', '-c', '--git-dir', '--work-tree', '--namespace'].includes(args[i])) i++;
    i++;
  }
  return { sub: (args[i] ?? '').toLowerCase(), rest: args.slice(i + 1) };
}

const PROTECTED_BRANCH = /(^|[:/+])(main|master)$/i;

function checkGit(name, args) {
  if (name !== 'git') return ALLOW;
  const { sub, rest } = parseGit(args);
  const has = (...flags) => rest.some(a => flags.includes(a));
  const shortHas = letter => rest.some(a => /^-[a-zA-Z]+$/.test(a) && a.includes(letter));

  if (['commit', 'push', 'merge'].includes(sub) && has('--no-verify')) {
    return deny(
      '--no-verify desativa o gate de qualidade (pre-commit). Corrija a falha em vez de contorná-la.'
    );
  }

  switch (sub) {
    case 'commit':
      if (shortHas('n')) return deny('`git commit -n` desativa o gate de qualidade (pre-commit).');
      return ask('Commit requer aprovação humana (Nível D).');

    case 'push': {
      const force =
        has('--force', '--mirror') ||
        rest.some(a => a.startsWith('--force-with-lease') || a.startsWith('+')) ||
        shortHas('f');
      const del = has('--delete') || shortHas('d') || rest.some(a => /^:./.test(a));
      const positional = rest.filter(a => !a.startsWith('-'));
      const refspecs = positional.slice(1);
      const touchesProtected = refspecs.some(r => PROTECTED_BRANCH.test(r));
      if ((force || del) && (touchesProtected || refspecs.length === 0)) {
        return deny(
          'Push forçado/exclusão em main/master (ou sem branch explícita) é bloqueado. Use uma branch de trabalho.'
        );
      }
      if (force || del)
        return ask('Push forçado ou exclusão de branch remota requer aprovação humana (Nível D).');
      return ask('Push requer aprovação humana (Nível D).');
    }

    case 'merge':
    case 'rebase':
    case 'cherry-pick':
    case 'revert':
      if (has('--abort')) return ALLOW;
      return ask(`git ${sub} altera o histórico e requer aprovação humana (Nível D).`);

    case 'reset':
      if (has('--hard', '--merge', '--keep')) {
        return ask('`git reset --hard` descarta alterações locais e requer aprovação humana.');
      }
      return ALLOW;

    case 'clean':
      if (shortHas('f') || has('--force'))
        return ask('`git clean -f` apaga arquivos não versionados e requer aprovação.');
      return ALLOW;

    case 'checkout':
      if (has('--', '.', '-f', '--force', '-p', '--patch')) {
        return ask('Este `git checkout` descarta alterações locais e requer aprovação humana.');
      }
      return ALLOW;

    case 'restore':
      if (!has('--staged', '-S') || has('--worktree', '-W')) {
        return ask('`git restore` descarta alterações locais e requer aprovação humana.');
      }
      return ALLOW;

    case 'switch':
      if (has('--discard-changes', '-f', '--force'))
        return ask('Troca de branch descartando alterações requer aprovação.');
      return ALLOW;

    case 'branch':
      if (has('-D', '-d', '--delete'))
        return ask('Exclusão de branch requer aprovação humana (Nível D).');
      return ALLOW;

    case 'tag':
      if (has('-d', '--delete')) return ask('Exclusão de tag requer aprovação humana (Nível D).');
      return ALLOW;

    case 'stash':
      if (['drop', 'clear'].includes((rest[0] ?? '').toLowerCase())) {
        return ask('Descartar stash requer aprovação humana.');
      }
      return ALLOW;

    case 'filter-branch':
    case 'filter-repo':
    case 'update-ref':
    case 'reflog':
    case 'gc':
    case 'prune':
      return ask(`git ${sub} pode reescrever ou apagar histórico; requer aprovação humana.`);

    default:
      return ALLOW;
  }
}

function checkPublishing(name, args) {
  const lower = args.map(a => a.toLowerCase());
  if (name === 'gh') {
    const [area, action] = lower;
    if (area === 'pr' && ['create', 'merge', 'close', 'ready'].includes(action)) {
      return ask(`gh pr ${action} requer aprovação humana (Nível D).`);
    }
    if (
      ['release', 'repo', 'secret', 'variable', 'workflow'].includes(area) &&
      action &&
      action !== 'list' &&
      action !== 'view'
    ) {
      return ask(`gh ${area} ${action} altera o GitHub e requer aprovação humana.`);
    }
    const method = lower.findIndex(a => a === '-x' || a === '--method');
    if (area === 'api' && method >= 0 && lower[method + 1] !== 'get') {
      return ask('Chamada de escrita na API do GitHub requer aprovação humana.');
    }
  }
  if (
    ['npm', 'pnpm', 'yarn', 'bun'].includes(name) &&
    ['publish', 'unpublish', 'deprecate'].includes(lower[0])
  ) {
    return ask(`${name} ${lower[0]} é uma publicação e requer aprovação humana (Nível D).`);
  }
  return ALLOW;
}

// ---------------------------------------------------------------------------
// Regras sobre o texto completo (independem de segmento)
// ---------------------------------------------------------------------------

function checkRawText(text) {
  if (/\bdrop\s+database\b/i.test(text)) return deny('DROP DATABASE é bloqueado.');
  if (
    /\bmkfs(\.\w+)?\b/i.test(text) ||
    /\bformat(-volume)?\s+[a-z]:/i.test(text) ||
    /\bdd\b[^\n]*\bof=\/dev\//i.test(text)
  ) {
    return deny('Formatação/escrita direta em disco é bloqueada.');
  }
  if (/\bdiskpart\b/i.test(text)) return deny('diskpart é bloqueado.');
  if (/\b(drop\s+(table|schema)|truncate\s+table)\b/i.test(text)) {
    return ask('Operação destrutiva em banco de dados requer aprovação humana.');
  }
  if (
    /\b(curl|wget|iwr|invoke-webrequest|irm|invoke-restmethod)\b[^|\n]*\|\s*(sh|bash|iex|invoke-expression)\b/i.test(
      text
    )
  ) {
    return ask('Executar script baixado da internet requer aprovação humana.');
  }
  if (/\b(powershell|pwsh)(\.exe)?\b[^\n]*\s-e(nc(odedcommand)?)?\s/i.test(text)) {
    return ask('Comando PowerShell codificado não pode ser inspecionado; requer aprovação humana.');
  }
  return ALLOW;
}

// ---------------------------------------------------------------------------
// API principal
// ---------------------------------------------------------------------------

const SHELLS = new Set(['bash', 'sh', 'zsh', 'powershell', 'pwsh', 'cmd']);

/** Analisa um comando de shell (Bash ou PowerShell) e devolve { decision, reason }. */
export function analyzeCommand(command, depth = 0) {
  if (!command || typeof command !== 'string') return ALLOW;
  const text = stripHereDocs(command);
  const results = [checkRawText(text)];

  for (const segment of splitSegments(text)) {
    const tokens = stripPrefixes(tokenize(segment));
    if (tokens.length === 0) continue;
    const name = commandName(tokens[0]);
    const args = tokens.slice(1);

    // bash -c "..." / powershell -Command "..." / cmd /c ...: analisa o comando interno
    if (SHELLS.has(name) && depth < 3) {
      const idx = args.findIndex(a => /^(-c|-command|\/c|\/k)$/i.test(a));
      if (idx >= 0) results.push(analyzeCommand(args.slice(idx + 1).join(' '), depth + 1));
    }
    if (name === 'eval' || name === 'invoke-expression' || name === 'iex') {
      results.push(
        ask('eval/Invoke-Expression não pode ser inspecionado; requer aprovação humana.')
      );
    }

    results.push(
      checkSecrets(name, args),
      checkDeletion(name, args),
      checkGit(name, args),
      checkPublishing(name, args)
    );
  }
  return strongest(results);
}

const GUARD_FILES = [
  /(^|[\\/])\.claude[\\/]settings(\.local)?\.json$/i,
  /(^|[\\/])scripts[\\/]hook-guard\.js$/i,
];

/** Avalia uma chamada de ferramenta do Claude Code (payload do PreToolUse). */
export function evaluateToolUse(payload) {
  const tool = payload?.tool_name ?? '';
  const input = payload?.tool_input ?? {};

  if (tool === 'Bash' || tool === 'PowerShell') return analyzeCommand(input.command);

  const filePath = input.file_path ?? input.notebook_path ?? input.path ?? '';
  if (isEnvPath(filePath)) {
    return deny(
      'Política de segredos: arquivos .env não podem ser lidos ou alterados por agentes.'
    );
  }
  if (
    ['Edit', 'Write', 'MultiEdit', 'NotebookEdit'].includes(tool) &&
    GUARD_FILES.some(r => r.test(filePath))
  ) {
    return ask('Alteração nas proteções do harness (hooks/guard) requer aprovação humana.');
  }
  return ALLOW;
}

// ---------------------------------------------------------------------------
// Execução como hook
// ---------------------------------------------------------------------------

const FORMATTABLE = /\.(ts|tsx|js|jsx|cjs|mjs|json|css|scss|html|vue)$/i;

function readPayload() {
  const raw = readFileSync(0, 'utf8');
  return raw.trim() ? JSON.parse(raw) : {};
}

function runPreTool() {
  let result;
  try {
    result = evaluateToolUse(readPayload());
  } catch (error) {
    // Falha fechada: na dúvida, pede confirmação humana.
    result = ask(`Harness Guard não conseguiu analisar a chamada (${error.message}).`);
  }
  if (result.decision !== 'allow') {
    process.stdout.write(
      JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'PreToolUse',
          permissionDecision: result.decision,
          permissionDecisionReason: `[Harness Guard] ${result.reason}`,
        },
      })
    );
  }
  process.exit(0);
}

function runPostEdit() {
  let payload;
  try {
    payload = readPayload();
  } catch {
    process.exit(0);
  }
  const projectDir = process.env.CLAUDE_PROJECT_DIR || payload.cwd || process.cwd();
  const filePath = payload?.tool_input?.file_path ?? payload?.tool_input?.notebook_path;
  if (!filePath || !FORMATTABLE.test(filePath)) process.exit(0);

  const absolute = path.resolve(projectDir, filePath);
  const relative = path.relative(projectDir, absolute);
  if (relative.startsWith('..') || path.isAbsolute(relative) || !existsSync(absolute))
    process.exit(0);

  const prettier = path.join(projectDir, 'node_modules', 'prettier', 'bin', 'prettier.cjs');
  if (!existsSync(prettier)) process.exit(0);

  try {
    // execFile (sem shell): o caminho do arquivo nunca é interpretado como comando.
    execFileSync(
      process.execPath,
      [prettier, '--write', '--ignore-unknown', '--log-level', 'warn', relative],
      {
        cwd: projectDir,
        timeout: 30_000,
        stdio: ['ignore', 'ignore', 'pipe'],
      }
    );
  } catch (error) {
    const detail = error.stderr?.toString().trim() || error.message;
    process.stderr.write(`[Harness Guard] Prettier falhou em ${relative}:\n${detail}\n`);
    process.exit(2); // devolve o erro ao agente para correção
  }
  process.exit(0);
}

const isMain = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);

if (isMain) {
  const action = process.argv[2];
  if (action === 'pre-tool') runPreTool();
  else if (action === 'post-edit') runPostEdit();
  else {
    process.stderr.write(
      `[Harness Guard] Ação desconhecida: ${action ?? '(nenhuma)'}. Use pre-tool ou post-edit.\n`
    );
    process.exit(0);
  }
}
