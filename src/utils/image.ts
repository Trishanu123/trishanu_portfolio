const CLOUDINARY_UPLOAD = '/image/upload/';

/**
 * Ask Cloudinary for a resized, auto-format (WebP/AVIF), auto-quality copy.
 * Non-Cloudinary URLs are returned unchanged.
 */
export const optimizedImage = (url: string, width: number): string => {
  if (!url || !url.includes('res.cloudinary.com') || !url.includes(CLOUDINARY_UPLOAD)) {
    return url;
  }
  return url.replace(CLOUDINARY_UPLOAD, `${CLOUDINARY_UPLOAD}f_auto,q_auto,w_${width},c_limit/`);
};
