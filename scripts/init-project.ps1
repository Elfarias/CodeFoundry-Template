<#
.SYNOPSIS
  Cria um novo projeto a partir do modelo CodeFoundry (ou inicializa uma copia ja feita).

.EXAMPLE
  # A partir da pasta do modelo: copia para ..\meu-projeto e inicializa
  powershell -ExecutionPolicy Bypass -File .\scripts\init-project.ps1 -Name "Meu Projeto" -Destination ..

.EXAMPLE
  # Dentro de uma copia feita manualmente: inicializa no lugar
  powershell -ExecutionPolicy Bypass -File .\scripts\init-project.ps1 -Name "Meu Projeto"

.NOTES
  Nao faz commit nem push (Nivel D): isso fica com voce.
  Arquivo mantido somente em ASCII para compatibilidade com o Windows PowerShell 5.1.
#>
[CmdletBinding()]
param(
  [Parameter(Mandatory = $true)][string]$Name,
  [string]$Description = "",
  [string]$Owner = "",
  [string]$Destination = "",
  [switch]$SkipInstall
)

$ErrorActionPreference = "Stop"
$utf8 = New-Object System.Text.UTF8Encoding($false)

function Write-Step([string]$msg) { Write-Host "==> $msg" -ForegroundColor Cyan }

function ConvertTo-Slug([string]$text) {
  $norm = $text.Normalize([Text.NormalizationForm]::FormD)
  $sb = New-Object System.Text.StringBuilder
  foreach ($ch in $norm.ToCharArray()) {
    if ([Globalization.CharUnicodeInfo]::GetUnicodeCategory($ch) -ne [Globalization.UnicodeCategory]::NonSpacingMark) {
      [void]$sb.Append($ch)
    }
  }
  $slug = ($sb.ToString().ToLowerInvariant() -replace '[^a-z0-9]+', '-').Trim('-')
  return $slug
}

function Update-TextFile([string]$path, [hashtable]$map) {
  if (-not (Test-Path -LiteralPath $path)) { return }
  $text = [IO.File]::ReadAllText($path, $utf8)
  $orig = $text
  foreach ($key in $map.Keys) { $text = $text.Replace($key, $map[$key]) }
  if ($text -ne $orig) { [IO.File]::WriteAllText($path, $text, $utf8) }
}

# --- Validacao de entrada ---------------------------------------------------
if ($Name -match '["\\]') { throw "O nome nao pode conter aspas nem barra invertida." }
$slug = ConvertTo-Slug $Name
if (-not $slug) { throw "Nome invalido: '$Name'." }
if (-not $Description) { $Description = "A definir." }
if (-not $Owner) {
  try { $Owner = (& git config user.name) } catch { $Owner = "" }
  if (-not $Owner) { $Owner = $env:USERNAME }
}

# Nomes do modelo (pasta ou repositorio), tolerando variacoes de grafia:
# CodeFoundry-Template, CodeFoundry_Template, CodeFundry_Tamplate...
$templateNamePattern = 'CodeF[o]?undry[-_ ]?T[ae]mplate'

$templateRoot = Split-Path -Parent $PSScriptRoot
$root = $templateRoot

# --- Copia opcional do modelo -----------------------------------------------
if ($Destination) {
  $destBase = (Resolve-Path -LiteralPath $Destination).Path
  $target = Join-Path $destBase $slug
  if ($target.StartsWith($templateRoot.TrimEnd('\') + '\', [StringComparison]::OrdinalIgnoreCase)) {
    throw "O destino nao pode ficar dentro do modelo: $target"
  }
  if ((Test-Path -LiteralPath $target) -and (Get-ChildItem -LiteralPath $target -Force | Select-Object -First 1)) {
    throw "A pasta de destino ja existe e nao esta vazia: $target"
  }
  Write-Step "Copiando o modelo para $target"
  & robocopy $templateRoot $target /E /XD node_modules .git coverage dist _bmad-output /XF .env ".env.*" "*.bak" /NFL /NDL /NJH /NJS /NP | Out-Null
  if ($LASTEXITCODE -ge 8) { throw "robocopy falhou (codigo $LASTEXITCODE)." }
  $root = $target
} elseif ((Split-Path -Leaf $root) -match $templateNamePattern) {
  throw "Para nao alterar o proprio modelo, use -Destination (ex.: -Destination ..) ou rode o script dentro de uma copia."
}

# Uma copia manual de um clone traz o .git ligado ao repositorio do modelo:
# o projeto novo faria push para o modelo. Recusa e orienta.
if (-not $Destination -and (Test-Path -LiteralPath (Join-Path $root ".git"))) {
  $origin = ""
  try { $origin = (& git -C $root remote get-url origin 2>$null) } catch { $origin = "" }
  if ($origin -match $templateNamePattern) {
    throw "Esta copia ainda esta ligada ao repositorio do modelo ($origin). Apague a pasta .git da copia (ou use -Destination a partir do modelo) e rode de novo."
  }
}

$tracker = Join-Path $root "PROJECT-TRACKER.md"
if (-not (Test-Path -LiteralPath $tracker)) { throw "PROJECT-TRACKER.md nao encontrado em $root." }
if (-not ([IO.File]::ReadAllText($tracker, $utf8).Contains("{{PROJECT_NAME}}"))) {
  throw "Este projeto ja foi inicializado (nao ha marcadores {{PROJECT_NAME}} no tracker)."
}

# --- README e LICENSE do projeto substituem os do modelo ----------------------
$tplDir = Join-Path $root "docs\templates"
foreach ($pair in @(@("README.projeto.md", "README.md"), @("LICENSE.projeto.md", "LICENSE.md"))) {
  $src = Join-Path $tplDir $pair[0]
  if (Test-Path -LiteralPath $src) {
    Move-Item -LiteralPath $src -Destination (Join-Path $root $pair[1]) -Force
  }
}
if ((Test-Path -LiteralPath $tplDir) -and -not (Get-ChildItem -LiteralPath $tplDir -Force | Select-Object -First 1)) {
  Remove-Item -LiteralPath $tplDir
}

# --- Substituicao dos marcadores --------------------------------------------
Write-Step "Preenchendo nome, descricao e responsavel"
$today = (Get-Date).ToString("yyyy-MM-dd")
$textMap = @{
  "{{PROJECT_NAME}}"        = $Name
  "{{PROJECT_DESCRIPTION}}" = $Description
  "{{OWNER}}"               = $Owner
  "{{DATE}}"                = $today
  "{{YEAR}}"                = (Get-Date).Year.ToString()
}
Get-ChildItem -LiteralPath $root -Filter *.md -File | ForEach-Object { Update-TextFile $_.FullName $textMap }
$safeOwner = $Owner.Replace('"', "'").Replace('\', '/')
foreach ($rel in @("_bmad\config.toml", "_bmad\config.user.toml", "_bmad\bmm\config.yaml", "_bmad\core\config.yaml")) {
  Update-TextFile (Join-Path $root $rel) @{ "{{PROJECT_NAME}}" = $Name; "{{OWNER}}" = $safeOwner }
}
$descJson = ConvertTo-Json $Description
Update-TextFile (Join-Path $root "package.json") @{
  '"name": "novo-projeto"'           = '"name": "' + $slug + '"'
  '"{{PROJECT_DESCRIPTION}}"'        = $descJson
}
Update-TextFile (Join-Path $root "package-lock.json") @{ '"name": "novo-projeto"' = '"name": "' + $slug + '"' }

# --- Git, dependencias e gate de qualidade -----------------------------------
Push-Location $root
try {
  if (-not (Test-Path -LiteralPath ".git")) {
    Write-Step "git init (branch main)"
    & git init -b main | Out-Null
    if ($LASTEXITCODE -ne 0) { throw "git init falhou." }
  }
  if (-not $SkipInstall) {
    Write-Step "npm install"
    & npm install
    if ($LASTEXITCODE -ne 0) { throw "npm install falhou." }
    Write-Step "npm run quality"
    & npm run quality
    if ($LASTEXITCODE -ne 0) { throw "npm run quality falhou; revise antes do primeiro commit." }
  }
} finally {
  Pop-Location
}

# O script de init pertence ao modelo; remove a copia do projeto novo.
Remove-Item -LiteralPath (Join-Path $root "scripts\init-project.ps1") -ErrorAction SilentlyContinue

Write-Host ""
Write-Host "Projeto '$Name' pronto em: $root" -ForegroundColor Green
Write-Host ""
Write-Host "Proximos passos:"
Write-Host "  1. code `"$root`""
Write-Host "  2. Revise e faca o primeiro commit (Nivel D - voce decide):"
Write-Host "       git add -A"
Write-Host "       git commit -m `"chore: inicia projeto a partir do modelo CodeFoundry`""
Write-Host "  3. (Opcional) Crie o repositorio no GitHub: gh repo create $slug --private --source . --push"
Write-Host "  4. No OpenCode: /project-coach -> RS, e siga a Proxima acao do PROJECT-TRACKER.md"
