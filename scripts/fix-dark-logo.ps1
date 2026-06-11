# Re-generate public/logo.jpg from the original dark label, trimming the white
# margin so the circular badge fills the frame edge-to-edge (no white ring when
# the UI clips it to a circle with rounded-full).
$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$srcPath = "$root\brand-assets\photos\dark-mode.jpeg"
$dstPath = "$root\public\logo.jpg"

$img = [System.Drawing.Bitmap]::new($srcPath)
$W = $img.Width
$H = $img.Height
$cx = [int]($W / 2)
$cy = [int]($H / 2)

# A pixel counts as background if it's near-white.
function Is-Bg($c) { return ($c.R -gt 238 -and $c.G -gt 238 -and $c.B -gt 238) }

# Walk inward along the center cross to find the badge's outer edge on each side.
$left = 0
for ($x = 0; $x -lt $cx; $x++) { if (-not (Is-Bg $img.GetPixel($x, $cy))) { $left = $x; break } }
$right = $W - 1
for ($x = $W - 1; $x -gt $cx; $x--) { if (-not (Is-Bg $img.GetPixel($x, $cy))) { $right = $x; break } }
$top = 0
for ($y = 0; $y -lt $cy; $y++) { if (-not (Is-Bg $img.GetPixel($cx, $y))) { $top = $y; break } }
$bottom = $H - 1
for ($y = $H - 1; $y -gt $cy; $y--) { if (-not (Is-Bg $img.GetPixel($cx, $y))) { $bottom = $y; break } }

# Inset a few px to eat anti-aliased white, then square up the crop box.
$inset = [int]([math]::Round($W * 0.004))
$left += $inset; $top += $inset; $right -= $inset; $bottom -= $inset
$boxW = $right - $left
$boxH = $bottom - $top
$side = [math]::Min($boxW, $boxH)
$sx = $left + [int](($boxW - $side) / 2)
$sy = $top + [int](($boxH - $side) / 2)

Write-Host "trim box: x=$left..$right y=$top..$bottom  -> square ${side}px at ($sx,$sy)"

$out = 800
$bmp = New-Object System.Drawing.Bitmap $out, $out
$g = [System.Drawing.Graphics]::FromImage($bmp)
$g.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$g.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
$g.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality
$g.Clear([System.Drawing.Color]::FromArgb(255, 22, 17, 15))
$srcRect = New-Object System.Drawing.Rectangle $sx, $sy, $side, $side
$dstRect = New-Object System.Drawing.Rectangle 0, 0, $out, $out
$g.DrawImage($img, $dstRect, $srcRect, [System.Drawing.GraphicsUnit]::Pixel)
$g.Dispose()
$img.Dispose()

$enc = [System.Drawing.Imaging.ImageCodecInfo]::GetImageEncoders() | Where-Object { $_.MimeType -eq 'image/jpeg' }
$ep = New-Object System.Drawing.Imaging.EncoderParameters 1
$ep.Param[0] = New-Object System.Drawing.Imaging.EncoderParameter([System.Drawing.Imaging.Encoder]::Quality, [long]88)
$bmp.Save($dstPath, $enc, $ep)
$bmp.Dispose()

$kb = [math]::Round((Get-Item $dstPath).Length / 1KB)
Write-Host "wrote logo.jpg  ${out}x${out}  $kb KB"
