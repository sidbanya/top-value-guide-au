// app/utilities/extract_image_name.ts

/**
 * Extracts the filename from an image URL.
 * @param url - The full image URL.
 * @returns The filename (e.g., "61GWJ+N--fL._AC_SL1500_.jpg").
 * @throws If the URL is invalid.
 */
export function extractImageName(url: string): string {
  try {
    const pathname: string = new URL(url).pathname;
    return pathname.substring(pathname.lastIndexOf('/') + 1);
  } catch (err) {
    throw new Error(`Invalid URL: ${err}`);
  }
}
