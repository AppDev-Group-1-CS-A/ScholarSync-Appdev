$ErrorActionPreference = "Stop"

$repoRoot = Split-Path -Parent $PSScriptRoot
Set-Location $repoRoot

function Test-HttpUp($url) {
  try {
    $r = Invoke-WebRequest -Uri $url -UseBasicParsing -TimeoutSec 2
    return $r.StatusCode -ge 200 -and $r.StatusCode -lt 500
  } catch {
    return $false
  }
}

# 1. Start Backend if not running
if (-not (Test-HttpUp "http://localhost:5000/health")) {
  Write-Host "Starting Backend server on port 5000..."
  Start-Process -FilePath "npm.cmd" -ArgumentList "--prefix", "backend", "run", "start" -WorkingDirectory $repoRoot -WindowStyle Hidden
} else {
  Write-Host "Backend already running on port 5000."
}

# 2. Start Frontend if not running
if (-not (Test-HttpUp "http://localhost:3000")) {
  Write-Host "Starting Frontend server on port 3000..."
  Start-Process -FilePath "npm.cmd" -ArgumentList "--prefix", "frontend", "run", "start:lan" -WorkingDirectory $repoRoot -WindowStyle Hidden
} else {
  Write-Host "Frontend already running on port 3000."
}

# Wait until port 3000 responds
for ($i = 0; $i -lt 30; $i++) {
  if (Test-HttpUp "http://localhost:3000") { break }
  Start-Sleep -Seconds 1
}

Write-Host "`nStarting fast HTTPS tunnel for your phone via Serveo (press Ctrl+C to stop)..."
Write-Host "Open the https://*.serveousercontent.com URL printed below on your phone, then tap 'Add to Home Screen' / 'Install App'!`n"
ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null -o ServerAliveInterval=30 -R 80:127.0.0.1:3000 serveo.net
