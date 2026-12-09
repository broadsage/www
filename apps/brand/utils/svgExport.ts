/**
 * Broadsage Vector & Raster Export Utilities
 * Provides clean XML serialization and crisp HiDPI (2K-3.5K) canvas PNG rendering.
 */

/**
 * Serializes an SVG DOM element to a clean standalone XML string.
 * Optionally enforces explicit pixel width/height for sharp rasterization.
 */
export function serializeSvg(
  svgElem: SVGElement,
  targetWidth?: number,
  targetHeight?: number
): string {
  const clone = svgElem.cloneNode(true) as SVGElement;
  clone.removeAttribute('id');
  clone.removeAttribute('class');
  clone.removeAttribute('style');
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  clone.setAttribute('shape-rendering', 'geometricPrecision');
  clone.setAttribute('text-rendering', 'geometricPrecision');

  if (targetWidth && targetHeight) {
    clone.setAttribute('width', String(targetWidth));
    clone.setAttribute('height', String(targetHeight));
  } else {
    clone.setAttribute('width', '100%');
    clone.setAttribute('height', '100%');
  }

  const serializer = new XMLSerializer();
  return serializer.serializeToString(clone);
}

/**
 * Triggers a browser file download for a given Blob.
 */
export function triggerBlobDownload(blob: Blob, filename: string): void {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

/**
 * Downloads the canonical static SVG file when available, falling back to DOM serialization.
 */
export async function downloadMasterSvg(
  publicPath: string,
  svgElem: SVGElement | null,
  filename: string
): Promise<void> {
  try {
    const res = await fetch(publicPath);
    if (res.ok) {
      const svgText = await res.text();
      const blob = new Blob([svgText], { type: 'image/svg+xml;charset=utf-8' });
      triggerBlobDownload(blob, filename);
      return;
    }
  } catch {
    // Fallback to DOM serialization below
  }

  if (svgElem) {
    downloadSvgElement(svgElem, filename);
  }
}

/**
 * Serializes and triggers a direct SVG vector file download.
 */
export function downloadSvgElement(svgElem: SVGElement, filename: string): void {
  const source = serializeSvg(svgElem);
  const blob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
  triggerBlobDownload(blob, filename);
}

/**
 * Renders an SVG element to a crisp high-resolution PNG on an offscreen HTML5 canvas.
 * Explicitly sets pixel width/height on the serialized SVG so browsers rasterize at full target resolution.
 */
export async function exportSvgToPng(
  svgElem: SVGElement,
  targetWidth: number,
  targetHeight: number,
  outputFilename: string
): Promise<void> {
  if (typeof document !== 'undefined' && document.fonts?.ready) {
    try {
      await document.fonts.ready;
    } catch {
      // Proceed even if FontFaceSet check fails
    }
  }

  return new Promise((resolve, reject) => {
    const source = serializeSvg(svgElem, targetWidth, targetHeight);
    const svgBlob = new Blob([source], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(svgBlob);
    const img = new Image();

    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = targetWidth;
        canvas.height = targetHeight;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          URL.revokeObjectURL(url);
          reject(new Error('Canvas 2D context unavailable'));
          return;
        }

        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = 'high';
        ctx.clearRect(0, 0, targetWidth, targetHeight);
        ctx.drawImage(img, 0, 0, targetWidth, targetHeight);

        canvas.toBlob((blob) => {
          if (!blob) {
            URL.revokeObjectURL(url);
            reject(new Error('Canvas PNG generation failed'));
            return;
          }
          triggerBlobDownload(blob, outputFilename);
          URL.revokeObjectURL(url);
          resolve();
        }, 'image/png');
      } catch (err) {
        URL.revokeObjectURL(url);
        reject(err);
      }
    };

    img.onerror = (err) => {
      URL.revokeObjectURL(url);
      reject(err);
    };

    img.src = url;
  });
}
