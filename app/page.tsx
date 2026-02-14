'use client';

import { useState } from 'react';
import UploadZone from '@/components/UploadZone';
import ConversionSettings from '@/components/ConversionSettings';
import ImagePreview from '@/components/ImagePreview';
import DownloadPanel from '@/components/DownloadPanel';
import { batchConvertImages, generateMultipleResolutions } from '@/utils/imageProcessor';
import { generateId } from '@/utils/fileHandler';
import styles from './page.module.css';

interface ImageData {
  id: string;
  originalFile: File;
  converted: any;
}

interface ProgressData {
  current: number;
  total: number;
}

interface ConversionSettings {
  format: string;
  quality: number;
  width: number;
  height: number;
  generateMultiple: boolean;
}

export default function Home() {
  const [images, setImages] = useState<ImageData[]>([]);
  const [isConverting, setIsConverting] = useState(false);
  const [progress, setProgress] = useState<ProgressData | null>(null);

  const handleFilesAdded = (files: File[]) => {
    const newImages = files.map((file) => ({
      id: generateId(),
      originalFile: file,
      converted: null,
    }));

    setImages((prev) => [...prev, ...newImages]);
  };

  const handleRemoveImage = (id: string) => {
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  const handleConvert = async (settings: ConversionSettings) => {
    setIsConverting(true);
    setProgress({ current: 0, total: images.length });

    try {
      const updatedImages = [...images];

      for (let i = 0; i < images.length; i++) {
        const image = images[i];

        try {
          let converted;

          if (settings.generateMultiple) {
            // Generate all three resolutions
            converted = await generateMultipleResolutions(image.originalFile, {
              format: settings.format,
              quality: settings.quality,
            });
          } else {
            // Generate single resolution
            const result = await batchConvertImages(
              [image.originalFile],
              {
                format: settings.format,
                quality: settings.quality,
                width: settings.width,
                height: settings.height,
              }
            );
            converted = result.filter((r: any) => r.status === 'success');
          }

          updatedImages[i] = {
            ...image,
            converted,
          };

          setImages([...updatedImages]);
          setProgress({ current: i + 1, total: images.length });
        } catch (error) {
          console.error(`Failed to convert ${image.originalFile.name}:`, error);
        }
      }
    } finally {
      setIsConverting(false);
      setProgress(null);
    }
  };

  return (
    <main className={styles.main}>
      <div className="container">
        {/* Header */}
        <header className={styles.header}>
          <h1 className={styles.title}>Bulk Image Converter</h1>
          <p className={styles.subtitle}>
            Convert and optimize images to WebP or JPEG with perfect 5:4 aspect ratio.
            <br />
            Ideal for Key Highlights sections with target file sizes of 100-300KB.
          </p>
        </header>

        {/* Upload Zone */}
        <UploadZone onFilesAdded={handleFilesAdded} />

        {/* Conversion Settings */}
        {images.length > 0 && (
          <ConversionSettings
            onConvert={handleConvert}
            isConverting={isConverting}
            imageCount={images.length}
          />
        )}

        {/* Progress Indicator */}
        {isConverting && progress && (
          <div className={`${styles.progress} glass-card`}>
            <div className={styles.progressHeader}>
              <span className={styles.progressText}>
                Converting images... {progress.current} of {progress.total}
              </span>
              <span className={styles.progressPercentage}>
                {Math.round((progress.current / progress.total) * 100)}%
              </span>
            </div>
            <div className={styles.progressBar}>
              <div
                className={styles.progressFill}
                style={{ width: `${(progress.current / progress.total) * 100}%` }}
              />
            </div>
          </div>
        )}

        {/* Image Preview Grid */}
        {images.length > 0 && (
          <div className={styles.previewSection}>
            <h2 className={styles.sectionTitle}>
              Your Images ({images.length})
            </h2>
            <div className={styles.previewGrid}>
              {images.map((image) => (
                <ImagePreview
                  key={image.id}
                  image={image}
                  onRemove={handleRemoveImage}
                />
              ))}
            </div>
          </div>
        )}

        {/* Download Panel */}
        <DownloadPanel images={images} isConverting={isConverting} />

        {/* Footer Info */}
        <footer className={styles.footer}>
          <div className={`${styles.infoCard} glass-card`}>
            <h3>📸 Image Specifications</h3>
            <ul>
              <li><strong>Aspect Ratio:</strong> 5:4 (perfect for Key Highlights)</li>
              <li><strong>Resolutions:</strong> 800×640, 1200×960, 1500×1200</li>
              <li><strong>Formats:</strong> WebP (recommended) or JPEG</li>
              <li><strong>Quality:</strong> WebP 80-85%, JPEG 85-90%</li>
              <li><strong>Target Size:</strong> 100-300KB per image</li>
            </ul>
          </div>

          <div className={`${styles.infoCard} glass-card`}>
            <h3>⚡ Why These Settings?</h3>
            <ul>
              <li><strong>5:4 Ratio:</strong> Matches your layout requirements</li>
              <li><strong>1200px+ Width:</strong> Sharp on retina displays</li>
              <li><strong>WebP Format:</strong> 30-50% smaller than JPEG</li>
              <li><strong>Optimized Quality:</strong> Best balance of size & clarity</li>
              <li><strong>Client-Side:</strong> Fast, secure, no server needed</li>
            </ul>
          </div>
        </footer>
      </div>
    </main>
  );
}
