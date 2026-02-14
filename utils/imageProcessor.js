/**
 * Image Processing Utilities
 * Handles image conversion, resizing, and aspect ratio management
 */

/**
 * Convert image to specified format with quality control
 * @param {File} file - Original image file
 * @param {Object} options - Conversion options
 * @returns {Promise<Object>} Converted image data
 */
export async function convertImage(file, options = {}) {
    const {
        format = 'webp',
        quality = 0.82,
        width = 1200,
        height = 960,
        maintainAspectRatio = true,
    } = options;

    return new Promise((resolve, reject) => {
        const img = new Image();
        const reader = new FileReader();

        reader.onload = (e) => {
            img.src = e.target.result;
        };

        img.onload = () => {
            try {
                const canvas = document.createElement('canvas');
                const ctx = canvas.getContext('2d');

                // Calculate dimensions for 5:4 aspect ratio
                const targetRatio = 5 / 4;
                let sourceX = 0;
                let sourceY = 0;
                let sourceWidth = img.width;
                let sourceHeight = img.height;

                if (maintainAspectRatio) {
                    const sourceRatio = img.width / img.height;

                    if (sourceRatio > targetRatio) {
                        // Image is wider than target ratio - crop width
                        sourceWidth = img.height * targetRatio;
                        sourceX = (img.width - sourceWidth) / 2;
                    } else {
                        // Image is taller than target ratio - crop height
                        sourceHeight = img.width / targetRatio;
                        sourceY = (img.height - sourceHeight) / 2;
                    }
                }

                // Set canvas size to target dimensions
                canvas.width = width;
                canvas.height = height;

                // Enable image smoothing for better quality
                ctx.imageSmoothingEnabled = true;
                ctx.imageSmoothingQuality = 'high';

                // Draw the cropped and resized image
                ctx.drawImage(
                    img,
                    sourceX,
                    sourceY,
                    sourceWidth,
                    sourceHeight,
                    0,
                    0,
                    width,
                    height
                );

                // Determine output format
                let outputFormat = format;
                let mimeType;
                let fileExtension;

                if (format === 'same') {
                    // Preserve original format
                    const originalType = file.type;
                    if (originalType === 'image/png') {
                        mimeType = 'image/png';
                        fileExtension = 'png';
                    } else if (originalType === 'image/webp') {
                        mimeType = 'image/webp';
                        fileExtension = 'webp';
                    } else if (originalType === 'image/gif') {
                        mimeType = 'image/gif';
                        fileExtension = 'gif';
                    } else if (originalType === 'image/avif') {
                        // AVIF not widely supported in canvas.toBlob, fallback to PNG
                        mimeType = 'image/png';
                        fileExtension = 'png';
                    } else {
                        // Default to JPEG for jpg/jpeg and unknown types
                        mimeType = 'image/jpeg';
                        fileExtension = 'jpg';
                    }
                    outputFormat = fileExtension;
                } else {
                    // Use specified format
                    mimeType = format === 'webp' ? 'image/webp' : 'image/jpeg';
                    fileExtension = format;
                }

                // Convert to desired format
                canvas.toBlob(
                    (blob) => {
                        if (!blob) {
                            reject(new Error('Failed to convert image'));
                            return;
                        }

                        const convertedFile = new File(
                            [blob],
                            `${file.name.split('.')[0]}_${width}x${height}.${fileExtension}`,
                            { type: mimeType }
                        );

                        resolve({
                            file: convertedFile,
                            blob,
                            url: URL.createObjectURL(blob),
                            size: blob.size,
                            width,
                            height,
                            format: outputFormat,
                            originalName: file.name,
                        });
                    },
                    mimeType,
                    quality
                );
            } catch (error) {
                reject(error);
            }
        };

        img.onerror = () => {
            reject(new Error('Failed to load image'));
        };

        reader.onerror = () => {
            reject(new Error('Failed to read file'));
        };

        reader.readAsDataURL(file);
    });
}

/**
 * Batch convert multiple images
 * @param {File[]} files - Array of image files
 * @param {Object} options - Conversion options
 * @param {Function} onProgress - Progress callback
 * @returns {Promise<Object[]>} Array of converted images
 */
export async function batchConvertImages(files, options = {}, onProgress = null) {
    const results = [];
    const total = files.length;

    for (let i = 0; i < files.length; i++) {
        try {
            const result = await convertImage(files[i], options);
            results.push({
                ...result,
                status: 'success',
                originalFile: files[i],
            });

            if (onProgress) {
                onProgress({
                    current: i + 1,
                    total,
                    percentage: ((i + 1) / total) * 100,
                    currentFile: files[i].name,
                });
            }
        } catch (error) {
            results.push({
                status: 'error',
                error: error.message,
                originalFile: files[i],
            });

            if (onProgress) {
                onProgress({
                    current: i + 1,
                    total,
                    percentage: ((i + 1) / total) * 100,
                    currentFile: files[i].name,
                    error: error.message,
                });
            }
        }
    }

    return results;
}

/**
 * Generate multiple resolutions of an image
 * @param {File} file - Original image file
 * @param {Object} options - Conversion options
 * @returns {Promise<Object[]>} Array of different resolutions
 */
export async function generateMultipleResolutions(file, options = {}) {
    const { format = 'webp', quality = 0.82 } = options;

    const resolutions = [
        { width: 800, height: 640, label: 'Minimum (800×640)' },
        { width: 1200, height: 960, label: 'Recommended (1200×960)' },
        { width: 1500, height: 1200, label: 'Optimal (1500×1200)' },
    ];

    const results = await Promise.all(
        resolutions.map(async (res) => {
            const converted = await convertImage(file, {
                format,
                quality,
                width: res.width,
                height: res.height,
            });

            return {
                ...converted,
                label: res.label,
            };
        })
    );

    return results;
}

/**
 * Validate image file
 * @param {File} file - File to validate
 * @returns {Object} Validation result
 */
export function validateImageFile(file) {
    const validTypes = [
        'image/jpeg',
        'image/jpg',
        'image/png',
        'image/webp',
        'image/gif',
        'image/avif'
    ];
    const maxSize = 50 * 1024 * 1024; // 50MB

    if (!validTypes.includes(file.type)) {
        return {
            valid: false,
            error: `Invalid file type: ${file.type}. Supported types: JPEG, PNG, WebP, GIF, AVIF`,
        };
    }

    if (file.size > maxSize) {
        return {
            valid: false,
            error: `File too large: ${(file.size / 1024 / 1024).toFixed(2)}MB. Maximum: 50MB`,
        };
    }

    return { valid: true };
}

/**
 * Format file size for display
 * @param {number} bytes - File size in bytes
 * @returns {string} Formatted file size
 */
export function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';

    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));

    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Calculate compression ratio
 * @param {number} originalSize - Original file size
 * @param {number} compressedSize - Compressed file size
 * @returns {string} Compression percentage
 */
export function calculateCompression(originalSize, compressedSize) {
    const ratio = ((originalSize - compressedSize) / originalSize) * 100;
    return ratio.toFixed(1) + '%';
}
