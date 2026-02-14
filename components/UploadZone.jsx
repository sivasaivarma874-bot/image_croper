'use client';

import { useState } from 'react';
import { handleFileDrop, handleFileInput } from '@/utils/fileHandler';
import { validateImageFile } from '@/utils/imageProcessor';
import styles from './UploadZone.module.css';

export default function UploadZone({ onFilesAdded }) {
    const [isDragging, setIsDragging] = useState(false);
    const [error, setError] = useState(null);

    const handleDragEnter = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(true);
    };

    const handleDragLeave = (e) => {
        e.preventDefault();
        e.stopPropagation();
        setIsDragging(false);
    };

    const handleDragOver = (e) => {
        e.preventDefault();
        e.stopPropagation();
    };

    const handleDrop = (e) => {
        setIsDragging(false);
        setError(null);

        const files = handleFileDrop(e);
        processFiles(files);
    };

    const handleFileSelect = (e) => {
        setError(null);
        const files = handleFileInput(e);
        processFiles(files);
    };

    const processFiles = (files) => {
        const validFiles = [];
        const errors = [];

        files.forEach((file) => {
            const validation = validateImageFile(file);
            if (validation.valid) {
                validFiles.push(file);
            } else {
                errors.push(`${file.name}: ${validation.error}`);
            }
        });

        if (errors.length > 0) {
            setError(errors.join('\n'));
        }

        if (validFiles.length > 0) {
            onFilesAdded(validFiles);
        }
    };

    return (
        <div className={styles.uploadZone}>
            <div
                className={`${styles.dropZone} ${isDragging ? styles.dragging : ''} glass-card`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
            >
                <div className={styles.uploadIcon}>
                    <svg
                        width="64"
                        height="64"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    >
                        <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                        <polyline points="17 8 12 3 7 8" />
                        <line x1="12" y1="3" x2="12" y2="15" />
                    </svg>
                </div>

                <h3 className={styles.uploadTitle}>
                    {isDragging ? 'Drop images here' : 'Drag & Drop Images'}
                </h3>

                <p className={styles.uploadDescription}>
                    or click to browse your files
                </p>

                <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleFileSelect}
                    className={styles.fileInput}
                    id="file-upload"
                />

                <label htmlFor="file-upload" className="btn-primary">
                    Choose Files
                </label>

                <p className={styles.uploadHint}>
                    Supports: JPEG, PNG, WebP, GIF • Max 50MB per file
                </p>
            </div>

            {error && (
                <div className={styles.errorMessage}>
                    <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                    >
                        <circle cx="12" cy="12" r="10" />
                        <line x1="12" y1="8" x2="12" y2="12" />
                        <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <pre>{error}</pre>
                </div>
            )}
        </div>
    );
}
