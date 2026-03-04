import { writeFileSync } from "fs";
import { createHash } from "crypto";
import zlib from "zlib";

// Generate minimal PNG icons for Chrome extension
// Pure Node.js — no dependencies

function crc32(buf) {
  let crc = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    crc ^= buf[i];
    for (let j = 0; j < 8; j++) {
      crc = (crc >>> 1) ^ (crc & 1 ? 0xedb88320 : 0);
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBytes = Buffer.from(type, "ascii");
  const len = Buffer.alloc(4);
  len.writeUInt32BE(data.length, 0);
  const combined = Buffer.concat([typeBytes, data]);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(combined), 0);
  return Buffer.concat([len, combined, crc]);
}

function createPNG(size) {
  // RGBA pixel data
  const pixels = Buffer.alloc(size * size * 4);

  const primary = [0x3d, 0x7a, 0x5f]; // Deep Sage
  const white = [0xff, 0xff, 0xff];
  const radius = size * 0.2;
  const center = size / 2;

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const idx = (y * size + x) * 4;

      // Check if inside rounded rect
      let inside = true;
      const corners = [
        [radius, radius],
        [size - radius, radius],
        [radius, size - radius],
        [size - radius, size - radius],
      ];

      if (x < radius && y < radius) {
        const dx = x - radius;
        const dy = y - radius;
        inside = dx * dx + dy * dy <= radius * radius;
      } else if (x > size - radius && y < radius) {
        const dx = x - (size - radius);
        const dy = y - radius;
        inside = dx * dx + dy * dy <= radius * radius;
      } else if (x < radius && y > size - radius) {
        const dx = x - radius;
        const dy = y - (size - radius);
        inside = dx * dx + dy * dy <= radius * radius;
      } else if (x > size - radius && y > size - radius) {
        const dx = x - (size - radius);
        const dy = y - (size - radius);
        inside = dx * dx + dy * dy <= radius * radius;
      }

      if (!inside) {
        pixels[idx] = 0;
        pixels[idx + 1] = 0;
        pixels[idx + 2] = 0;
        pixels[idx + 3] = 0;
        continue;
      }

      // Draw the break line (zigzag) and leaf
      const nx = x / size;
      const ny = y / size;

      // Zigzag break line
      let isBreakLine = false;
      const lineWidth = 0.04;

      // Line from top-center-left to center: (0.35, 0.3) → (0.55, 0.5)
      {
        const t = (ny - 0.3) / 0.2;
        if (t >= 0 && t <= 1) {
          const expectedX = 0.35 + t * 0.2;
          if (Math.abs(nx - expectedX) < lineWidth) isBreakLine = true;
        }
      }
      // Line from center to bottom-center-right: (0.45, 0.5) → (0.65, 0.7)
      {
        const t = (ny - 0.5) / 0.2;
        if (t >= 0 && t <= 1) {
          const expectedX = 0.45 + t * 0.2;
          if (Math.abs(nx - expectedX) < lineWidth) isBreakLine = true;
        }
      }

      // Leaf shape (teardrop) growing from break
      let isLeaf = false;
      {
        const lx = nx - 0.55;
        const ly = ny - 0.35;
        // Rotated teardrop
        const r2 = lx * lx + ly * ly;
        if (r2 < 0.025 && ly < 0 && lx > -0.08) {
          const leafShape = (lx + 0.04) * 2 + ly * 0.5;
          if (leafShape > -0.05 && leafShape < 0.12) isLeaf = true;
        }
      }

      if (isBreakLine || isLeaf) {
        pixels[idx] = white[0];
        pixels[idx + 1] = white[1];
        pixels[idx + 2] = white[2];
        pixels[idx + 3] = 255;
      } else {
        pixels[idx] = primary[0];
        pixels[idx + 1] = primary[1];
        pixels[idx + 2] = primary[2];
        pixels[idx + 3] = 255;
      }
    }
  }

  // PNG encoding
  // Add filter byte (0 = None) before each row
  const rawData = Buffer.alloc(size * (size * 4 + 1));
  for (let y = 0; y < size; y++) {
    rawData[y * (size * 4 + 1)] = 0; // filter: None
    pixels.copy(
      rawData,
      y * (size * 4 + 1) + 1,
      y * size * 4,
      (y + 1) * size * 4
    );
  }

  const compressed = zlib.deflateSync(rawData);

  // IHDR
  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0); // width
  ihdr.writeUInt32BE(size, 4); // height
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type (RGBA)
  ihdr[10] = 0; // compression
  ihdr[11] = 0; // filter
  ihdr[12] = 0; // interlace

  // Build PNG
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  const ihdrChunk = pngChunk("IHDR", ihdr);
  const idatChunk = pngChunk("IDAT", compressed);
  const iendChunk = pngChunk("IEND", Buffer.alloc(0));

  return Buffer.concat([signature, ihdrChunk, idatChunk, iendChunk]);
}

const sizes = [16, 32, 48, 128];
for (const size of sizes) {
  const png = createPNG(size);
  writeFileSync(`public/icons/icon-${size}.png`, png);
  console.log(`Created icon-${size}.png (${png.length} bytes)`);
}
