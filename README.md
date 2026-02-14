# Bulk Image Converter

A premium web application for bulk image upload and conversion to optimized WebP/JPEG format with 5:4 aspect ratio. Perfect for Key Highlights sections and web optimization.

## ✨ Features

- **🎯 Perfect 5:4 Aspect Ratio** - Smart cropping for consistent dimensions
- **📦 Bulk Processing** - Convert multiple images at once
- **🎨 Multiple Formats** - WebP (recommended) and JPEG support
- **📏 Multiple Resolutions** - 800×640, 1200×960, 1500×1200
- **⚡ Client-Side Processing** - Fast, secure, no server needed
- **💾 Batch Download** - Download all images as ZIP
- **🎭 Premium UI** - Modern glassmorphism design with smooth animations
- **📱 Responsive** - Works perfectly on desktop, tablet, and mobile

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📸 Image Specifications

### Recommended Settings

- **Aspect Ratio:** 5:4 (perfect for Key Highlights)
- **Dimensions:**
  - Minimum: 800×640px
  - Recommended: 1200×960px (best for retina displays)
  - Optimal: 1500×1200px (highest quality)
- **Format:** WebP (30-50% smaller than JPEG)
- **Quality:**
  - WebP: 80-85%
  - JPEG: 85-90%
- **Target File Size:** 100-300KB per image

### Why These Settings?

1. **5:4 Aspect Ratio** - Matches your layout requirements perfectly
2. **1200px+ Width** - Ensures sharp display on retina/high-DPI screens
3. **WebP Format** - Superior compression with excellent quality
4. **Optimized Quality** - Best balance between file size and visual clarity
5. **Performance** - Fast loading times without sacrificing quality

## 🛠️ Technology Stack

- **Framework:** Next.js 14+ with App Router
- **Styling:** Vanilla CSS with modern design system
- **Image Processing:** Canvas API (browser-based)
- **File Handling:** JSZip for batch downloads
- **Type Safety:** TypeScript

## 📖 Usage

1. **Upload Images**
   - Drag and drop images onto the upload zone
   - Or click "Choose Files" to browse

2. **Configure Settings**
   - Select output format (WebP or JPEG)
   - Adjust quality (80-90%)
   - Choose resolution or generate all three

3. **Convert**
   - Click "Convert Images" button
   - Watch the progress bar

4. **Download**
   - Download individual images
   - Or download all as ZIP file

## 🎨 Features in Detail

### Smart Aspect Ratio Cropping

The app automatically crops images to 5:4 aspect ratio using center-weighted cropping:
- Preserves the main subject
- No distortion or stretching
- Maintains image quality

### Quality Optimization

- WebP: 80-85% quality (recommended)
- JPEG: 85-90% quality
- Target: 100-300KB file size
- High-quality image smoothing

### Batch Processing

- Process multiple images simultaneously
- Real-time progress tracking
- Error handling for individual files
- Maintains original filenames

## 📱 Browser Support

- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Opera 76+

## 🔒 Privacy

All image processing happens in your browser. No images are uploaded to any server.

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Feel free to submit issues or pull requests.

---

Built with ❤️ for optimal web image performance
