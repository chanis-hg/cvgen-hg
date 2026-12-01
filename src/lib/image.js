import { LIMITS } from "../data/model";

export const PHOTO_SIZE = 400;
export const MAX_FILE_BYTES = 8 * 1024 * 1024;
export const MAX_PIXELS = 40_000_000;
const QUALITIES = [0.8, 0.6, 0.4];

const TOP_BIAS = 0.25;

export function clamp(value, min, max) {
  return Math.min(max, Math.max(min, value));
}

// Sur une photo en hauteur, le visage et le haut du corps sont en haut :
// le cadrage par défaut garde le haut plutôt que le milieu.
export function defaultCenter(width, height) {
  const side = Math.min(width, height);
  return { cx: width / 2, cy: height > width ? side / 2 + (height - side) * TOP_BIAS : height / 2 };
}

export function cropRect(width, height, zoom = 1, cx = width / 2, cy = height / 2) {
  const side = Math.min(width, height) / clamp(zoom, 1, 4);
  return {
    side,
    sx: clamp(cx - side / 2, 0, width - side),
    sy: clamp(cy - side / 2, 0, height - side),
  };
}

export function fitSize(width, height, target = PHOTO_SIZE) {
  const { cx, cy } = defaultCenter(width, height);
  const { side: sourceSide, sx, sy } = cropRect(width, height, 1, cx, cy);
  return { side: Math.round(Math.min(1, target / sourceSide) * sourceSide), sx, sy, sourceSide };
}

export function exceedsPixels(width, height) {
  return width * height > MAX_PIXELS;
}

export function drawCrop(img, crop) {
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  const { cx, cy } = crop ?? defaultCenter(width, height);
  const { side: sourceSide, sx, sy } = cropRect(width, height, crop?.zoom ?? 1, cx, cy);
  const side = Math.round(Math.min(1, PHOTO_SIZE / sourceSide) * sourceSide);
  const canvas = document.createElement("canvas");
  canvas.width = side;
  canvas.height = side;
  const context = canvas.getContext("2d");
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, side, side);
  context.drawImage(img, sx, sy, sourceSide, sourceSide, 0, 0, side, side);
  return canvas;
}

export function encodeCanvas(canvas) {
  for (const quality of QUALITIES) {
    const result = canvas.toDataURL("image/jpeg", quality);
    if (result.length <= LIMITS.photoChars) return result;
  }
  throw new Error("size");
}

export function compressPhoto(file) {
  return new Promise((resolve, reject) => {
    if (!file.type.startsWith("image/")) return reject(new Error("type"));
    if (file.size > MAX_FILE_BYTES) return reject(new Error("size"));
    const url = URL.createObjectURL(file);
    const img = new Image();
    const finish = (settle, value) => {
      img.onload = null;
      img.onerror = null;
      img.src = "";
      URL.revokeObjectURL(url);
      settle(value);
    };
    img.onload = () => {
      try {
        if (!img.naturalWidth || !img.naturalHeight) throw new Error("read");
        if (exceedsPixels(img.naturalWidth, img.naturalHeight)) throw new Error("pixels");
        return finish(resolve, encodeCanvas(drawCrop(img)));
      } catch (error) {
        const known = ["pixels", "size"].includes(error.message);
        finish(reject, known ? error : new Error("read"));
      }
    };
    img.onerror = () => finish(reject, new Error("read"));
    img.src = url;
  });
}

export function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error("read"));
    img.src = src;
  });
}
