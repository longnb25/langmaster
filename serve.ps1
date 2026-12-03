# LangMaster - server local nho: phuc vu web + luu tien do ra file (userdata\*.json)
$root = Split-Path -Parent $MyInvocation.MyCommand.Path
$port = 5500
$dataDir = Join-Path $root 'userdata'
if (-not (Test-Path $dataDir)) { New-Item -ItemType Directory -Path $dataDir | Out-Null }
$listener = New-Object System.Net.HttpListener
$listener.Prefixes.Add("http://localhost:$port/")
try { $listener.Start() } catch { Write-Host "Khong mo duoc cong $port (co the dang chay roi)."; exit 1 }
Write-Host "LangMaster dang chay: http://localhost:$port/   (dong cua so nay de dung)"
Write-Host "Tien do luu tai: $dataDir"
$mime = @{ '.html'='text/html; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.json'='application/json; charset=utf-8'; '.png'='image/png'; '.svg'='image/svg+xml'; '.ico'='image/x-icon'; '.txt'='text/plain; charset=utf-8' }
$rootFull = [IO.Path]::GetFullPath($root)
while ($listener.IsListening) {
  $ctx = $listener.GetContext()
  $req = $ctx.Request; $res = $ctx.Response
  try {
    $path = [Uri]::UnescapeDataString($req.Url.AbsolutePath)
    $res.Headers.Add('Cache-Control','no-store')
    if ($path -like '/api/state/*') {
      $name = ($path.Substring(11)) -replace '[^a-zA-Z0-9_-]',''
      $file = Join-Path $dataDir "$name.json"
      if ($req.HttpMethod -eq 'PUT') {
        $sr = New-Object System.IO.StreamReader($req.InputStream, [Text.Encoding]::UTF8)
        $body = $sr.ReadToEnd(); $sr.Close()
        [IO.File]::WriteAllText($file, $body, (New-Object Text.UTF8Encoding($false)))
        $res.StatusCode = 200
      } elseif (Test-Path $file) {
        $bytes = [IO.File]::ReadAllBytes($file)
        $res.ContentType = 'application/json; charset=utf-8'
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $res.StatusCode = 204 }
    } else {
      if ($path -eq '/') { $path = '/index.html' }
      $full = [IO.Path]::GetFullPath((Join-Path $root ($path.TrimStart('/') -replace '/','\')))
      if (-not $full.StartsWith($rootFull)) { $res.StatusCode = 403 }
      elseif (Test-Path $full -PathType Container) {
        if (-not $path.EndsWith('/')) { $res.StatusCode = 301; $res.RedirectLocation = $path + '/' }
        else {
          $idx = Join-Path $full 'index.html'
          if (Test-Path $idx) { $bytes = [IO.File]::ReadAllBytes($idx); $res.ContentType = $mime['.html']; $res.OutputStream.Write($bytes,0,$bytes.Length) } else { $res.StatusCode = 404 }
        }
      }
      elseif (Test-Path $full -PathType Leaf) {
        $ext = [IO.Path]::GetExtension($full).ToLower()
        $res.ContentType = $(if ($mime.ContainsKey($ext)) { $mime[$ext] } else { 'application/octet-stream' })
        $bytes = [IO.File]::ReadAllBytes($full)
        $res.OutputStream.Write($bytes, 0, $bytes.Length)
      } else { $res.StatusCode = 404 }
    }
  } catch { try { $res.StatusCode = 500 } catch {} }
  finally { try { $res.Close() } catch {} }
}
