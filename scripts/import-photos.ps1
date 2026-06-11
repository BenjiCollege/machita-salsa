# One-time import: back up the user's original PNGs, then write optimized,
# correctly-named JPEGs into public/products and public/uses.
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$backup = "$root\brand-assets\photos"
New-Item -ItemType Directory -Force $backup | Out-Null

$jpegCodec = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() |
  Where-Object { $_.MimeType -eq 'image/jpeg' }
$encParams = New-Object System.Drawing.Imaging.EncoderParameters 1
$encParams.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter(
  [System.Drawing.Imaging.Encoder]::Quality, [long]85)

# source (relative to public)  =>  @(destination, maxPx, squareCrop)
$map = @(
  @('products\8oz.png',              'products\original-8oz.jpg', 1000, $true),
  @('products\4oz and 8oz.png',      'products\gift-pack.jpg',    1200, $false),
  @('uses\tacos.png',                'uses\tacos.jpg',            1200, $false),
  @('uses\huevos.png',               'uses\eggs.jpg',             1200, $false),
  @('uses\pizza.png',                'uses\pizza.jpg',            1200, $false),
  @('uses\ramen.png',                'uses\ramen.jpg',            1200, $false),
  @('uses\carne asadas.png',         'uses\grilled-meats.jpg',    1200, $false),
  @('uses\pan con aguacate.png',     'uses\avocado-toast.jpg',    1200, $false),
  @('uses\bowls de arroz.png',       'uses\rice-bowls.jpg',       1200, $false)
)

foreach ($entry in $map) {
  $src = "$root\public\$($entry[0])"
  $dst = "$root\public\$($entry[1])"
  $maxPx = $entry[2]
  $square = $entry[3]

  if (-not (Test-Path $src)) { Write-Host "skip (missing) $($entry[0])"; continue }

  Copy-Item $src "$backup\$(Split-Path $src -Leaf)" -Force
  $img = [System.Drawing.Image]::FromFile($src)

  if ($square) {
    # center-crop to a square, then scale
    $side = [math]::Min($img.Width, $img.Height)
    $sx = [int](($img.Width - $side) / 2)
    $sy = [int](($img.Height - $side) / 2)
    $out = [math]::Min($maxPx, $side)
    $bmp = New-Object System.Drawing.Bitmap $out, $out
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::FromArgb(255, 22, 17, 15))
    $srcRect = New-Object System.Drawing.Rectangle $sx, $sy, $side, $side
    $dstRect = New-Object System.Drawing.Rectangle 0, 0, $out, $out
    $g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
  } else {
    $scale = [math]::Min(1, $maxPx / [math]::Max($img.Width, $img.Height))
    $w = [int]($img.Width * $scale)
    $h = [int]($img.Height * $scale)
    $bmp = New-Object System.Drawing.Bitmap $w, $h
    $g = [System.Drawing.Graphics]::FromImage($bmp)
    $g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
    $g.Clear([System.Drawing.Color]::FromArgb(255, 22, 17, 15))
    $g.DrawImage($img, 0, 0, $w, $h)
  }

  $g.Dispose(); $img.Dispose()
  $bmp.Save($dst, $jpegCodec, $encParams)
  $bmp.Dispose()

  $srcKB = [math]::Round((Get-Item $src).Length / 1KB)
  $dstKB = [math]::Round((Get-Item $dst).Length / 1KB)
  Remove-Item $src
  Write-Host "$($entry[0]) ($srcKB KB)  ->  $($entry[1]) ($dstKB KB)"
}

Write-Host "`nDone. Originals backed up to brand-assets/photos."
