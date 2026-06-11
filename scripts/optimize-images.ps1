# ─────────────────────────────────────────────────────────────────────────────
#  Machita — image optimizer
#
#  Resizes every image in public/products and public/uses to a web-friendly
#  size (max 1200px on the long edge) and re-encodes as JPEG quality 85.
#  Safe to run repeatedly — already-small images are left untouched.
#
#  Usage (from the project root):
#    powershell -File scripts\optimize-images.ps1
# ─────────────────────────────────────────────────────────────────────────────

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$folders = @("$root\public\products", "$root\public\uses")
$maxPx = 1200
$quality = 85

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters 1
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality, [long]$quality)

foreach ($folder in $folders) {
  if (-not (Test-Path $folder)) { continue }
  $images = Get-ChildItem $folder -File |
    Where-Object { $_.Extension -match '\.(jpe?g|png|webp)$' }

  foreach ($file in $images) {
    $img = [System.Drawing.Image]::FromFile($file.FullName)
    $needsResize = ($img.Width -gt $maxPx) -or ($img.Height -gt $maxPx)
    $needsReencode = ($file.Extension -ne '.jpg') -or ($file.Length -gt 400KB)

    if (-not ($needsResize -or $needsReencode)) {
      $img.Dispose()
      Write-Host "ok       $($file.Name) ($([math]::Round($file.Length/1KB)) KB)"
      continue
    }

    $scale = [math]::Min(1, $maxPx / [math]::Max($img.Width, $img.Height))
    $w = [int]($img.Width * $scale)
    $h = [int]($img.Height * $scale)

    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    # Flatten any transparency onto charcoal (corners are clipped in the UI)
    $g.Clear([System.Drawing.Color]::FromArgb(255, 22, 17, 15))
    $g.DrawImage($img, 0, 0, $w, $h)
    $g.Dispose()
    $img.Dispose()

    $outPath = [System.IO.Path]::ChangeExtension($file.FullName, '.jpg')
    $tmpPath = "$outPath.tmp"
    $bmp.Save($tmpPath, $jpegCodec, $encParams)
    $bmp.Dispose()

    if ($file.FullName -ne $outPath) { Remove-Item $file.FullName }
    Move-Item -Force $tmpPath $outPath

    $newKB = [math]::Round((Get-Item $outPath).Length / 1KB)
    Write-Host "resized  $($file.Name) -> $([System.IO.Path]::GetFileName($outPath)) ($newKB KB, ${w}x${h})"
  }
}

Write-Host "`nDone. Images are ready for production."
