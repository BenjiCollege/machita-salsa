# ─────────────────────────────────────────────────────────────────────────────
#  Machita — finalize assets for production
#
#  1. Turns the uploaded logos into optimized, correctly-named JPEGs:
#       light-mode.png  -> logo-light.jpg  (cream label, light mode)
#       dark-mode.jpeg  -> logo.jpg        (dark label, dark mode + jar)
#  2. Re-encodes every product/use photo to max 1000px JPEG q82 so the
#     cards load fast (they display at ~350px; 1400px was overkill).
#  3. Backs up the raw uploads to brand-assets and removes them from public.
#
#  Run from the project root:  & scripts\finalize-assets.ps1
# ─────────────────────────────────────────────────────────────────────────────
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$pub = "$root\public"
$backup = "$root\brand-assets\photos"
New-Item -ItemType Directory -Force $backup | Out-Null

$jpeg = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }

function Save-Jpeg($bmp, $path, $quality) {
  $ep = New-Object System.Drawing.Imaging.EncoderParameters 1
  $ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
    [System.Drawing.Imaging.Encoder]::Quality, [long]$quality)
  $bmp.Save($path, $jpeg, $ep)
}

# Draw $src into a new bitmap of $w x $h with a flat background, return bitmap.
function New-Scaled($src, $w, $h, $bg) {
  $bmp = New-Object System.Drawing.Bitmap $w, $h
  $g = [System.Drawing.Graphics]::FromImage($bmp)
  $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
  $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
  $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
  $g.Clear($bg)
  $g.DrawImage($src, 0, 0, $w, $h)
  $g.Dispose()
  return $bmp
}

$cream = [System.Drawing.Color]::FromArgb(255, 246, 239, 221)
$charcoal = [System.Drawing.Color]::FromArgb(255, 22, 17, 15)

# ── 1. Logos (square, 800px) ─────────────────────────────────────────────────
$logoJobs = @(
  @("$pub\light-mode.png", "$pub\logo-light.jpg", $cream),
  @("$pub\dark-mode.jpeg", "$pub\logo.jpg",       $charcoal)
)
foreach ($job in $logoJobs) {
  if (-not (Test-Path $job[0])) { Write-Host "skip (missing) $(Split-Path $job[0] -Leaf)"; continue }
  Copy-Item $job[0] "$backup\$(Split-Path $job[0] -Leaf)" -Force
  $img = [System.Drawing.Image]::FromFile($job[0])
  $side = [math]::Min(800, [math]::Min($img.Width, $img.Height))
  $bmp = New-Scaled $img $side $side $job[2]
  $img.Dispose()
  Save-Jpeg $bmp $job[1] 86
  $bmp.Dispose()
  Remove-Item $job[0]
  $kb = [math]::Round((Get-Item $job[1]).Length / 1KB)
  Write-Host "logo  $(Split-Path $job[1] -Leaf)  ${side}x${side}  $kb KB"
}

# ── 2. Photos (max 1000px long edge, q82) ────────────────────────────────────
foreach ($dir in @("$pub\products", "$pub\uses")) {
  if (-not (Test-Path $dir)) { continue }
  Get-ChildItem $dir -File -Filter *.jpg | ForEach-Object {
    $img = [System.Drawing.Image]::FromFile($_.FullName)
    $scale = [math]::Min(1.0, 1000.0 / [math]::Max($img.Width, $img.Height))
    $w = [int][math]::Round($img.Width * $scale)
    $h = [int][math]::Round($img.Height * $scale)
    $bmp = New-Scaled $img $w $h $charcoal
    $img.Dispose()
    $tmp = "$($_.FullName).tmp"
    Save-Jpeg $bmp $tmp 82
    $bmp.Dispose()
    Move-Item -Force $tmp $_.FullName
    $kb = [math]::Round((Get-Item $_.FullName).Length / 1KB)
    Write-Host "photo $($_.Name)  ${w}x${h}  $kb KB"
  }
}

Write-Host "`nDone."
