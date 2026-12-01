import { useRef, useState } from "react";
import { useI18n } from "../i18n";
import { clamp, cropRect, defaultCenter, drawCrop, encodeCanvas } from "../lib/image";
import { Button } from "../components/ui";
import styles from "./Editor.module.css";

const VIEW = 240;

export default function PhotoCropper({ img, onApply, onCancel }) {
  const { t } = useI18n();
  const width = img.naturalWidth;
  const height = img.naturalHeight;
  const [zoom, setZoom] = useState(1);
  const [center, setCenter] = useState(() => defaultCenter(width, height));
  const drag = useRef(null);

  const rect = cropRect(width, height, zoom, center.cx, center.cy);
  const scale = VIEW / rect.side;

  const move = (dx, dy) => {
    setCenter((c) => ({
      cx: clamp(c.cx - dx * rect.side, rect.side / 2, width - rect.side / 2),
      cy: clamp(c.cy - dy * rect.side, rect.side / 2, height - rect.side / 2),
    }));
  };

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerMove = (e) => {
    if (!drag.current) return;
    move((e.clientX - drag.current.x) / VIEW, (e.clientY - drag.current.y) / VIEW);
    drag.current = { x: e.clientX, y: e.clientY };
  };
  const onPointerUp = () => {
    drag.current = null;
  };
  const onKeyDown = (e) => {
    const step = 0.05;
    const keys = { ArrowLeft: [step, 0], ArrowRight: [-step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
    if (!keys[e.key]) return;
    e.preventDefault();
    move(...keys[e.key]);
  };

  const apply = () => {
    const crop = { cx: center.cx, cy: center.cy, zoom };
    onApply(encodeCanvas(drawCrop(img, crop)));
  };

  return (
    <div className={styles.cropper}>
      <p className={styles.mutedSmall}>{t("field.photo.cropHint")}</p>
      <div
        className={styles.cropView}
        style={{ width: VIEW, height: VIEW }}
        tabIndex={0}
        role="group"
        aria-label={t("field.photo.cropArea")}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        onKeyDown={onKeyDown}
      >
        <img
          src={img.src}
          alt=""
          draggable={false}
          style={{
            width: width * scale,
            height: height * scale,
            left: -rect.sx * scale,
            top: -rect.sy * scale,
          }}
        />
        <span className={styles.cropMask} aria-hidden="true" />
      </div>
      <label className={styles.cropZoom}>
        {t("field.photo.zoom")}
        <input
          type="range"
          min="1"
          max="3"
          step="0.05"
          value={zoom}
          onChange={(e) => setZoom(Number(e.target.value))}
        />
      </label>
      <div className={styles.photoActions}>
        <Button size="small" onClick={apply}>
          {t("field.photo.apply")}
        </Button>
        <Button variant="ghost" size="small" onClick={onCancel}>
          {t("field.photo.cancel")}
        </Button>
      </div>
    </div>
  );
}
