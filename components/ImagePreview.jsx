'use client';

import { useState, useEffect } from 'react';
import { formatFileSize, calculateCompression } from '@/utils/imageProcessor';
import styles from './ImagePreview.module.css';

export default function ImagePreview({ image, onRemove }) {
    const [previewUrl, setPreviewUrl] = useState(null);

    useEffect(() => {
        // Create preview URL for original image
        if (image.originalFile) {
            const url = URL.createObjectURL(image.originalFile);
            setPreviewUrl(url);
            return () => URL.revokeObjectURL(url);
        }
    }, [image.originalFile]);

    const hasConverted = image.converted && image.converted.length > 0;
    const firstConverted = hasConverted ? image.converted[0] : null;

    return (
        <div className={`${styles.preview} glass-card fade-in`}>
            {/* Image Display */}
            <div className={styles.imageContainer}>
                {previewUrl && (
                    <img
                        src={hasConverted ? firstConverted.url : previewUrl}
                        alt={image.originalFile?.name || 'Preview'}
                        className={styles.image}
                    />
                )}

                {hasConverted && (
                    <div className={styles.badge}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="20 6 9 17 4 12" />
                        </svg>
                        Converted
                    </div>
                )}
            </div>

            {/* Image Info */}
            <div className={styles.info}>
                <h4 className={styles.filename}>
                    {image.originalFile?.name || 'Unknown'}
                </h4>

                {hasConverted ? (
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Original:</span>
                            <span className={styles.statValue}>
                                {formatFileSize(image.originalFile.size)}
                            </span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Converted:</span>
                            <span className={styles.statValue}>
                                {formatFileSize(firstConverted.size)}
                            </span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Saved:</span>
                            <span className={`${styles.statValue} ${styles.success}`}>
                                {calculateCompression(image.originalFile.size, firstConverted.size)}
                            </span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Dimensions:</span>
                            <span className={styles.statValue}>
                                {firstConverted.width}×{firstConverted.height}
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className={styles.stats}>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Size:</span>
                            <span className={styles.statValue}>
                                {formatFileSize(image.originalFile?.size || 0)}
                            </span>
                        </div>
                        <div className={styles.statItem}>
                            <span className={styles.statLabel}>Status:</span>
                            <span className={styles.pending}>Pending conversion</span>
                        </div>
                    </div>
                )}
            </div>

            {/* Actions */}
            <div className={styles.actions}>
                <button
                    onClick={() => onRemove(image.id)}
                    className="btn-secondary"
                    title="Remove image"
                >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <polyline points="3 6 5 6 21 6" />
                        <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                    </svg>
                    Remove
                </button>
            </div>
        </div>
    );
}
