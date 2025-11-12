# Images Directory

This directory stores cached images downloaded from the Fanatik Bike website during scraping.

## Structure

- Downloaded images are saved with format: `{partName}_{timestamp}.{extension}`
- Placeholder image is used when download fails
- Images are served statically via Express at `/images/` route

## Supported Formats

- JPG/JPEG
- PNG
- WebP
- GIF
