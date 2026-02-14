/**
 * File Handling Utilities
 * Handles file operations, ZIP creation, and downloads
 */

import JSZip from 'jszip';
import { saveAs } from 'file-saver';

/**
 * Read file as data URL
 * @param {File} file - File to read
 * @returns {Promise<string>} Data URL
 */
export function readFileAsDataURL(file) {
    return new Promise((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = (e) => resolve(e.target.result);
        reader.onerror = reject;
        reader.readAsDataURL(file);
    });
}

/**
 * Download a single file
 * @param {Blob} blob - File blob
 * @param {string} filename - Desired filename
 */
export function downloadFile(blob, filename) {
    try {
        // Try using file-saver first
        saveAs(blob, filename);
    } catch (error) {
        console.warn('file-saver failed, using fallback:', error);
        // Fallback to native browser download
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        link.download = filename;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }
}

/**
 * Create and download ZIP file with multiple images
 * @param {Array} images - Array of image objects with blob and filename
 * @param {string} zipFilename - Name for the ZIP file
 * @returns {Promise<void>}
 */
export async function downloadAsZip(images, zipFilename = 'converted-images.zip') {
    try {
        console.log('Creating ZIP with', images.length, 'images');
        const zip = new JSZip();

        // Add each image to the ZIP
        images.forEach((image, index) => {
            const filename = image.file?.name || image.filename || `image-${index + 1}.${image.format || 'webp'}`;
            console.log('Adding to ZIP:', filename);
            zip.file(filename, image.blob);
        });

        // Generate ZIP file
        console.log('Generating ZIP file...');
        const content = await zip.generateAsync({
            type: 'blob',
            compression: 'DEFLATE',
            compressionOptions: {
                level: 6
            }
        });

        console.log('ZIP generated, size:', content.size, 'bytes');

        // Create a proper blob with the correct MIME type
        const zipBlob = new Blob([content], { type: 'application/zip' });

        // Try using file-saver first (most reliable)
        try {
            saveAs(zipBlob, zipFilename);
            console.log('ZIP download triggered via file-saver');
        } catch (fileSaverError) {
            console.warn('file-saver failed, using native method:', fileSaverError);

            // Fallback to native download with proper attributes
            const url = URL.createObjectURL(zipBlob);
            const link = document.createElement('a');
            link.style.display = 'none';
            link.href = url;
            link.download = zipFilename;
            link.setAttribute('download', zipFilename); // Force download attribute

            // Append to body, click, and remove
            document.body.appendChild(link);

            // Use setTimeout to ensure the link is in the DOM
            setTimeout(() => {
                link.click();
                console.log('ZIP download triggered via native method');

                // Clean up after download
                setTimeout(() => {
                    document.body.removeChild(link);
                    URL.revokeObjectURL(url);
                    console.log('Cleanup completed');
                }, 100);
            }, 0);
        }

    } catch (error) {
        console.error('Failed to create/download ZIP:', error);
        alert('Failed to download ZIP file. Please try downloading images individually.');
    }
}

/**
 * Handle file drop event
 * @param {DragEvent} event - Drop event
 * @returns {File[]} Array of dropped files
 */
export function handleFileDrop(event) {
    event.preventDefault();
    event.stopPropagation();

    const files = [];

    if (event.dataTransfer.items) {
        // Use DataTransferItemList interface
        for (let i = 0; i < event.dataTransfer.items.length; i++) {
            if (event.dataTransfer.items[i].kind === 'file') {
                const file = event.dataTransfer.items[i].getAsFile();
                if (file) files.push(file);
            }
        }
    } else {
        // Use DataTransfer interface
        for (let i = 0; i < event.dataTransfer.files.length; i++) {
            files.push(event.dataTransfer.files[i]);
        }
    }

    return files;
}

/**
 * Handle file input change
 * @param {Event} event - Change event
 * @returns {File[]} Array of selected files
 */
export function handleFileInput(event) {
    const files = [];

    if (event.target.files) {
        for (let i = 0; i < event.target.files.length; i++) {
            files.push(event.target.files[i]);
        }
    }

    return files;
}

/**
 * Generate unique ID
 * @returns {string} Unique ID
 */
export function generateId() {
    return `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
}

/**
 * Copy text to clipboard
 * @param {string} text - Text to copy
 * @returns {Promise<boolean>} Success status
 */
export async function copyToClipboard(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        console.error('Failed to copy to clipboard:', error);
        return false;
    }
}
