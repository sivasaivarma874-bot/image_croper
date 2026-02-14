'use client';

import { useState } from 'react';
import styles from './ConversionSettings.module.css';

export default function ConversionSettings({ onConvert, isConverting, imageCount }) {
    const [format, setFormat] = useState('same');
    const [quality, setQuality] = useState(90);
    const [resolution, setResolution] = useState('1200x960');
    const [generateMultiple, setGenerateMultiple] = useState(false);

    const handleConvert = () => {
        const [width, height] = resolution.split('x').map(Number);

        const settings = {
            format,
            quality: quality / 100,
            width,
            height,
            generateMultiple,
        };

        onConvert(settings);
    };

    const getQualityRange = () => {
        if (format === 'same') {
            return { min: 85, max: 95, recommended: 90 };
        }
        if (format === 'webp') {
            return { min: 80, max: 85, recommended: 82 };
        }
        return { min: 85, max: 90, recommended: 87 };
    };

    const qualityRange = getQualityRange();

    return (
        <div className={`${styles.settings} glass-card`}>
            <h2 className={styles.title}>Conversion Settings</h2>

            <div className={styles.settingsGrid}>
                {/* Format Selection */}
                <div className={styles.settingGroup}>
                    <label htmlFor="format" className={styles.label}>
                        Output Format
                    </label>
                    <select
                        id="format"
                        value={format}
                        onChange={(e) => {
                            setFormat(e.target.value);
                            // Adjust quality to recommended range
                            if (e.target.value === 'same') {
                                setQuality(90);
                            } else if (e.target.value === 'webp') {
                                setQuality(82);
                            } else {
                                setQuality(87);
                            }
                        }}
                        className={styles.select}
                    >
                        <option value="same">Same as Original (Ratio Only)</option>
                        <option value="webp">WebP (Recommended)</option>
                        <option value="jpeg">JPEG</option>
                    </select>
                    <p className={styles.hint}>
                        {format === 'same'
                            ? 'Keeps original format, only converts to 5:4 aspect ratio'
                            : format === 'webp'
                                ? '30-50% smaller file size with excellent quality'
                                : 'Universal compatibility, slightly larger files'}
                    </p>
                </div>

                {/* Quality Slider */}
                <div className={styles.settingGroup}>
                    <label htmlFor="quality" className={styles.label}>
                        Quality: {quality}%
                    </label>
                    <input
                        type="range"
                        id="quality"
                        min={qualityRange.min}
                        max={qualityRange.max}
                        value={quality}
                        onChange={(e) => setQuality(Number(e.target.value))}
                        className={styles.slider}
                    />
                    <div className={styles.rangeLabels}>
                        <span>{qualityRange.min}%</span>
                        <span className={styles.recommended}>
                            Recommended: {qualityRange.recommended}%
                        </span>
                        <span>{qualityRange.max}%</span>
                    </div>
                </div>

                {/* Resolution Selection */}
                <div className={styles.settingGroup}>
                    <label htmlFor="resolution" className={styles.label}>
                        Resolution (5:4 Aspect Ratio)
                    </label>
                    <select
                        id="resolution"
                        value={resolution}
                        onChange={(e) => setResolution(e.target.value)}
                        className={styles.select}
                    >
                        <option value="800x640">800×640px (Minimum)</option>
                        <option value="1200x960">1200×960px (Recommended)</option>
                        <option value="1500x1200">1500×1200px (Optimal)</option>
                    </select>
                    <p className={styles.hint}>
                        {resolution === '800x640' && 'Good for thumbnails and previews'}
                        {resolution === '1200x960' && 'Perfect for most displays and retina screens'}
                        {resolution === '1500x1200' && 'Best quality for high-DPI displays'}
                    </p>
                </div>

                {/* Multiple Resolutions Option */}
                <div className={styles.settingGroup}>
                    <label className={styles.checkboxLabel}>
                        <input
                            type="checkbox"
                            checked={generateMultiple}
                            onChange={(e) => setGenerateMultiple(e.target.checked)}
                            className={styles.checkbox}
                        />
                        <span>Generate all three resolutions</span>
                    </label>
                    <p className={styles.hint}>
                        Creates 800×640, 1200×960, and 1500×1200 versions of each image
                    </p>
                </div>
            </div>

            {/* Convert Button */}
            <button
                onClick={handleConvert}
                disabled={isConverting || imageCount === 0}
                className={`btn-primary ${styles.convertButton}`}
            >
                {isConverting ? (
                    <>
                        <span className={styles.spinner}></span>
                        Converting...
                    </>
                ) : (
                    <>
                        Convert {imageCount} {imageCount === 1 ? 'Image' : 'Images'}
                    </>
                )}
            </button>

            {/* Target File Size Info */}
            <div className={styles.infoBox}>
                <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                >
                    <circle cx="12" cy="12" r="10" />
                    <line x1="12" y1="16" x2="12" y2="12" />
                    <line x1="12" y1="8" x2="12.01" y2="8" />
                </svg>
                <p>
                    Target file size: <strong>100-300KB</strong> per image for optimal web performance
                </p>
            </div>
        </div>
    );
}
