param(
  [Parameter(Mandatory)][string]$In,
  [Parameter(Mandatory)][string]$PngDir,
  [Parameter(Mandatory)][string]$Suffix,
  [string]$Prefix = 'p7'
)
# Decodes REA capture_browser_scenario persisted JSON:
#  - saves each step's screenshot artifact as {Prefix}-{step_id}{Suffix}.png
#  - dumps every console / page-error event to p7-events-{Prefix}{Suffix}.txt
$ErrorActionPreference = 'Stop'
$raw = [IO.File]::ReadAllText($In)
$j = $raw | ConvertFrom-Json
$nr = $j.normalized_result
Write-Host "== normalized_result keys: $($nr.PSObject.Properties.Name -join ', ')"

$eventLines = [System.Collections.Generic.List[string]]::new()
$DomDir = $PngDir

foreach ($s in @($nr.steps)) {
  # Save any dom artifact as JSON so it can be grepped afterwards
  if ($s.artifacts -and $s.artifacts.dom) {
    $dpath = Join-Path $DomDir ("p7-dom-{0}{1}.json" -f $s.step_id, $Suffix)
    $s.artifacts.dom | ConvertTo-Json -Depth 8 -Compress | Set-Content -LiteralPath $dpath -Encoding utf8
    Write-Host ("DOM  saved -> {0}" -f $dpath)
  }
  if ($s.step_id -eq 'scenario_start') {
    Write-Host "SKIP step scenario_start (duplicate start_url load)"
    continue
  }
  $art = $s.artifacts
  $shot = $null
  if ($art -and $art.screenshot) {
    if ($art.screenshot.value -and $art.screenshot.value.data_base64) {
      $shot = $art.screenshot.value
    } elseif ($art.screenshot.data_base64) {
      $shot = $art.screenshot
    }
  }
  if ($shot) {
    $name = "{0}-{1}{2}.png" -f $Prefix, $s.step_id, $Suffix
    $path = Join-Path $PngDir $name
    $bytes = [Convert]::FromBase64String($shot.data_base64)
    [IO.File]::WriteAllBytes($path, $bytes)
    $magic = (($bytes[0..7] | ForEach-Object { '{0:X2}' -f $_ }) -join ' ')
    $pngOk = ($bytes.Length -gt 8 -and $magic -eq '89 50 4E 47 0D 0A 1A 0A')
    Write-Host ("PNG  {0}  bytes={1}  png-magic-ok={2}  sha256={3}" -f $name, $bytes.Length, $pngOk, $shot.sha256)
  } else {
    $st = ''
    if ($art -and $art.screenshot) { $st = $art.screenshot.state }
    Write-Host "NO-SHOT step=$($s.step_id) state=$st"
  }
}

if ($nr.events) {
  $evArr = @($nr.events.items)
  Write-Host "== events: retained=$($nr.events.retained) dropped=$($nr.events.dropped) items=$($evArr.Count)"
  foreach ($e in $evArr) {
    $line = $e | ConvertTo-Json -Depth 4 -Compress
    if ($line.Length -gt 500) { $line = $line.Substring(0, 500) + '…[trunc]' }
    Write-Host ("  {0}" -f $line)
    $eventLines.Add($line)
  }
}
$evPath = Join-Path $PngDir "p7-events-$Prefix$Suffix.txt"
Set-Content -LiteralPath $evPath -Value $eventLines -Encoding utf8
Write-Host "EVENTS saved -> $evPath ($($eventLines.Count) lines)"
