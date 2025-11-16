# PWA Icon Generator Script

# This script helps you generate the required PWA icons from your existing icon.svg
# You can use tools like ImageMagick or online converters

# Using ImageMagick (install with: sudo apt-get install imagemagick):

# Generate 192x192 icon
convert -background none -resize 192x192 icon.svg icon-192x192.png

# Generate 384x384 icon  
convert -background none -resize 384x384 icon.svg icon-384x384.png

# Generate 512x512 icon
convert -background none -resize 512x512 icon.svg icon-512x512.png

# Or use an online tool:
# 1. Go to https://realfavicongenerator.net/
# 2. Upload your icon.svg
# 3. Download the generated icons
# 4. Place them in the public folder

echo "Icons generated successfully!"
