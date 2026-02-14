'use client';

import { downloadFile, downloadAsZip } from '@/utils/fileHandler';
import { formatFileSize } from '@/utils/imageProcessor';
import styles from './DownloadPanel.module.css';

export default function DownloadPanel({ images, isConverting }) {
    const convertedImages = images.filter(img => img.converted && img.converted.length > 0);
    const totalOriginalSize = images.reduce((sum, img) => sum + (img.originalFile?.size || 0), 0);
    const totalConvertedSize = convertedImages.reduce((sum, img) => {
        if (img.converted && img.converted.length > 0) {
            const firstConverted = img.converted[0];
            return sum + (firstConverted?.size || 0);
        }
        return sum;
    }, 0);

    const handleDownloadSingle = (image) => {
        if (image.converted && image.converted.length > 0) {
            image.converted.forEach((converted) => {
                downloadFile(converted.blob, converted.file.name);
            });
        }
    };

    const handleDownloadAll = async () => {
        const allConverted = [];

        convertedImages.forEach((image) => {
            if (image.converted) {
                image.converted.forEach((converted) => {
                    allConverted.push({
                        blob: converted.blob,
                        filename: converted.file.name,
                        format: converted.format,
                    });
                });
            }
        });

        if (allConverted.length > 0) {
            const timestamp = new Date().toISOString().split('T')[0];
            await downloadAsZip(allConverted, `converted-images-${timestamp}.zip`);
        }
    };

    if (convertedImages.length === 0) {
        return null;
    }

    const savedSpace = totalOriginalSize - totalConvertedSize;
    const savedPercentage = totalOriginalSize > 0
        ? ((savedSpace / totalOriginalSize) * 100).toFixed(1)
        : '0.0';

    return (
        <div className={`${styles.panel} glass-card`}>
            <div className={styles.header}>
                <h2 className={styles.title}>Download Converted Images</h2>
                <div className={styles.stats}>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>Total Converted</span>
                        <span className={styles.statValue}>{convertedImages.length}</span>
                    </div>
                    <div className={styles.statCard}>
                        <span className={styles.statLabel}>Space Saved</span>
                        <span className={`${styles.statValue} ${styles.success}`}>
                            {formatFileSize(savedSpace)} ({savedPercentage}%)
                        </span>
                    </div>
                </div>
            </div>

            <div className={styles.actions}>
                <button
                    onClick={handleDownloadAll}
                    disabled={isConverting}
                    className="btn-primary"
                >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="7 10 12 15 17 10" />
                        <line x1="12" y1="15" x2="12" y2="3" />
                    </svg>
                    Download All as ZIP
                </button>
            </div>

            <div className={styles.imageList}>
                {convertedImages.map((image) => (
                    <div key={image.id} className={styles.imageItem}>
                        <div className={styles.imageInfo}>
                            <span className={styles.imageName}>
                                {image.originalFile?.name || 'Unknown'}
                            </span>
                            <span className={styles.imageCount}>
                                {image.converted.length} {image.converted.length === 1 ? 'version' : 'versions'}
                            </span>
                        </div>
                        <button
                            onClick={() => handleDownloadSingle(image)}
                            className="btn-secondary"
                        >
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                                <polyline points="7 10 12 15 17 10" />
                                <line x1="12" y1="15" x2="12" y2="3" />
                            </svg>
                            Download
                        </button>
                    </div>
                ))}
            </div>
        </div>
    );
}
