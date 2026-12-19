# Shows the album in the "out" folder at http://localhost:<port>/ and opens the browser.
# Used by preview.bat. Needs nothing to be installed.
$ErrorActionPreference = 'Stop'
$root = (Resolve-Path (Join-Path $PSScriptRoot '..\out')).Path
$types = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8';
  '.json'='application/json'; '.txt'='text/plain; charset=utf-8'; '.jpg'='image/jpeg'; '.jpeg'='image/jpeg';
  '.png'='image/png'; '.webp'='image/webp'; '.ico'='image/x-icon'; '.svg'='image/svg+xml'; '.woff2'='font/woff2' }

$l = $null
foreach ($port in 3000, 3100, 3200, 3300, 8080) {
  try {
    $t = New-Object System.Net.HttpListener
    $t.Prefixes.Add("http://localhost:$port/")
    $t.Start()
    $l = $t
    break
  } catch { }
}
if (-not $l) { Write-Host 'Could not start. Please tell Claude.'; exit 1 }

$url = $l.Prefixes | Select-Object -First 1
Write-Host "Album: $url"
Write-Host 'Close this window when you are done.'
Start-Process $url

while ($l.IsListening) {
  $c = $l.GetContext()
  try {
    $p = [Uri]::UnescapeDataString($c.Request.Url.AbsolutePath).TrimStart('/').Replace('/', '\')
    $f = Join-Path $root $p
    if (Test-Path -LiteralPath $f -PathType Container) { $f = Join-Path $f 'index.html' }
    if (-not (Test-Path -LiteralPath $f -PathType Leaf)) { $f = Join-Path $root '404.html'; $c.Response.StatusCode = 404 }
    $ext = [IO.Path]::GetExtension($f).ToLower()
    $c.Response.ContentType = $(if ($types[$ext]) { $types[$ext] } else { 'application/octet-stream' })
    $b = [IO.File]::ReadAllBytes($f)
    $c.Response.ContentLength64 = $b.Length
    $c.Response.OutputStream.Write($b, 0, $b.Length)
  } catch { } finally { $c.Response.Close() }
}
