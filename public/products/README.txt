Product photography — save your images here with these exact filenames and
the product cards will display them automatically (a styled jar mockup shows
for any that are missing):

  original-4oz.jpg
  original-8oz.jpg      <- the 8 oz jar hero shot
  extra-fuego-8oz.jpg
  gift-pack.jpg

Square images (1:1) look best. You can also upload images from the /admin
dashboard instead. After dropping files in, run the optimizer from the
project root so large renders don't slow the site:

  powershell -File scripts\optimize-images.ps1
