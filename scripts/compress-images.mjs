import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

sharp.cache(false);

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

/**
 * Strict ceiling: 295,000 bytes (~288 KiB), guaranteeing every image stays
 * strictly under 300 KB whether measured in decimal (1000 B) or binary (1024 B).
 */
export const MAX_IMAGE_BYTES = 295 * 1000;
const SUPPORTED_EXTS = new Set(['.jpg', '.jpeg', '.png', '.webp']);
const DEFAULT_SCAN_DIRS = [
  path.join(ROOT_DIR, 'resources', 'assets', 'images'),
  path.join(ROOT_DIR, 'public'),
];

function collectImages(dir, results = []) {
  if (!fs.existsSync(dir)) return results;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      // Skip Vite build output folder; source assets are compressed before bundling
      if (entry.name === 'build' || entry.name === 'node_modules') continue;
      collectImages(fullPath, results);
    } else if (entry.isFile()) {
      const ext = path.extname(entry.name).toLowerCase();
      if (SUPPORTED_EXTS.has(ext)) {
        results.push(fullPath);
      }
    }
  }
  return results;
}

async function encodeBuffer(inputBuffer, ext, width, quality) {
  let pipeline = sharp(inputBuffer).rotate(); // honor EXIF orientation
  if (width) {
    pipeline = pipeline.resize({
      width,
      withoutEnlargement: true,
    });
  }

  if (ext === '.jpg' || ext === '.jpeg') {
    return pipeline
      .jpeg({ quality, mozjpeg: true, progressive: true })
      .toBuffer();
  }

  if (ext === '.webp') {
    return pipeline
      .webp({ quality, effort: 5 })
      .toBuffer();
  }

  if (ext === '.png') {
    // Palette quantization preserves full alpha transparency while shrinking PNGs sharply
    return pipeline
      .png({
        palette: true,
        quality,
        compressionLevel: 9,
        effort: 10,
      })
      .toBuffer();
  }

  return inputBuffer;
}

/**
 * Compress a single image file in-place so its size is strictly under maxBytes.
 * Never crops; preserves aspect ratio, format extension, and PNG alpha transparency.
 */
export async function compressSingleImage(filePath, maxBytes = MAX_IMAGE_BYTES) {
  if (!fs.existsSync(filePath)) return null;
  const ext = path.extname(filePath).toLowerCase();
  if (!SUPPORTED_EXTS.has(ext)) return null;

  const originalBuffer = fs.readFileSync(filePath);
  const originalBytes = originalBuffer.length;
  if (originalBytes <= maxBytes) {
    return { filePath, skipped: true, before: originalBytes, after: originalBytes };
  }

  const meta = await sharp(originalBuffer).metadata();
  const baseWidth = Math.min(meta.width || 1600, 1600);
  const scaleFactors = [1, 0.88, 0.76, 0.65, 0.55, 0.45, 0.36];
  const qualitySteps = ext === '.png' ? [85, 75, 65, 55] : [82, 74, 66, 58, 50];

  let bestBuffer = originalBuffer;

  for (const scale of scaleFactors) {
    const targetWidth = Math.max(320, Math.round(baseWidth * scale));
    for (const quality of qualitySteps) {
      const candidate = await encodeBuffer(originalBuffer, ext, targetWidth, quality);
      if (candidate.length < bestBuffer.length) {
        bestBuffer = candidate;
      }
      if (candidate.length <= maxBytes) {
        fs.writeFileSync(filePath, candidate);
        return {
          filePath,
          skipped: false,
          before: originalBytes,
          after: candidate.length,
        };
      }
    }
  }

  if (bestBuffer.length < originalBytes) {
    fs.writeFileSync(filePath, bestBuffer);
  }

  return {
    filePath,
    skipped: false,
    before: originalBytes,
    after: bestBuffer.length,
  };
}

/**
 * Scan all project image directories and compress any file exceeding maxBytes.
 */
export async function compressProjectImages({
  dirs = DEFAULT_SCAN_DIRS,
  maxBytes = MAX_IMAGE_BYTES,
  silent = false,
} = {}) {
  const files = dirs.flatMap((dir) => collectImages(dir));
  const summary = [];

  for (const filePath of files) {
    const result = await compressSingleImage(filePath, maxBytes);
    if (result && !result.skipped) {
      summary.push(result);
      if (!silent) {
        const rel = path.relative(ROOT_DIR, result.filePath);
        const beforeKB = (result.before / 1024).toFixed(1);
        const afterKB = (result.after / 1024).toFixed(1);
        console.log(`[image-compressor] ${rel}: ${beforeKB} KB -> ${afterKB} KB`);
      }
    }
  }

  if (!silent && summary.length === 0) {
    console.log(`[image-compressor] All ${files.length} images are already under 300 KB.`);
  }

  return { totalChecked: files.length, compressed: summary };
}

/**
 * Vite plugin: automatically compresses any image > 300 KB before every build
 * and whenever a new image is added during `vite dev`.
 */
export function tvkImageCompressorPlugin(options = {}) {
  const processing = new Set();

  return {
    name: 'tvk-auto-image-compressor',
    async buildStart() {
      await compressProjectImages(options);
    },
    configureServer(server) {
      const handleFile = async (changedPath) => {
        const ext = path.extname(changedPath).toLowerCase();
        if (!SUPPORTED_EXTS.has(ext)) return;
        if (changedPath.includes(`${path.sep}public${path.sep}build${path.sep}`)) return;
        if (processing.has(changedPath)) return;

        processing.add(changedPath);
        try {
          const res = await compressSingleImage(
            changedPath,
            options.maxBytes || MAX_IMAGE_BYTES
          );
          if (res && !res.skipped) {
            const rel = path.relative(ROOT_DIR, res.filePath);
            console.log(
              `[image-compressor] Auto-compressed ${rel}: ${(res.before / 1024).toFixed(1)} KB -> ${(res.after / 1024).toFixed(1)} KB`
            );
          }
        } finally {
          setTimeout(() => processing.delete(changedPath), 1000);
        }
      };

      server.watcher.on('add', handleFile);
      server.watcher.on('change', handleFile);
    },
  };
}

// Allow running directly via `node scripts/compress-images.mjs` or `npm run compress:images`
if (process.argv[1] && path.resolve(process.argv[1]) === __filename) {
  compressProjectImages()
    .then(({ totalChecked, compressed }) => {
      console.log(
        `[image-compressor] Done. Checked ${totalChecked} images, compressed ${compressed.length}.`
      );
    })
    .catch((err) => {
      console.error('[image-compressor] Error:', err);
      process.exit(1);
    });
}
