import { useState } from 'react';
import { DEFAULT_PHOTO_STYLE, PLACEHOLDER_PHOTOS } from '../constants';
import { normalizePhoto, photoStyleToCss } from '../utils/entryPhoto';
import styles from './PhotoLab.module.css';

const defaultStyle = () => ({
  ...DEFAULT_PHOTO_STYLE,
  duotone: { ...DEFAULT_PHOTO_STYLE.duotone },
});

export function PhotoLab({ photo, onChange, compact }) {
  const [showPicker, setShowPicker] = useState(false);
  const current = normalizePhoto(photo) || { src: null, style: defaultStyle() };
  const style = current.style;

  const updateStyle = (key, value) => {
    onChange({
      ...current,
      style: { ...style, [key]: value },
    });
  };

  const updateDuotone = (key, value) => {
    onChange({
      ...current,
      style: {
        ...style,
        duotone: { ...style.duotone, [key]: value },
      },
    });
  };

  const setPhotoSrc = (src) => {
    onChange({ ...current, src });
    setShowPicker(false);
  };

  const cssVars = photoStyleToCss(style);
  const duotoneEnabled = style.duotone?.enabled;

  return (
    <div className={`${styles.photoLab} ${compact ? styles.compact : ''}`}>
      <div className={styles.polaroidFrame}>
        <div
          className={styles.photoWrap}
          style={cssVars}
        >
          {current.src ? (
            <img src={current.src} alt="" className={styles.photoImg} />
          ) : (
            <div className={styles.photoPlaceholder}>
              <span>No photo</span>
              <button type="button" className={styles.addPhotoBtn} onClick={() => setShowPicker(true)}>
                Add photo
              </button>
            </div>
          )}
          {current.src && (
            <>
              <div className={styles.tintOverlay} />
              {duotoneEnabled && (
                <div
                  className={styles.duotoneOverlay}
                  style={{
                    background: `linear-gradient(180deg, ${style.duotone.color1} 0%, ${style.duotone.color2} 100%)`,
                    mixBlendMode: 'overlay',
                    opacity: 0.5,
                  }}
                />
              )}
            </>
          )}
        </div>
        {current.src && (
          <span className={styles.stickerLabel}>
            {duotoneEnabled ? 'Duotone' : 'Blush Tint'}
          </span>
        )}
      </div>

      {current.src && (
        <div className={styles.controls}>
          <div className={styles.controlRow}>
            <label>Tint</label>
            <input
              type="color"
              value={style.tint || '#F897A8'}
              onChange={(e) => updateStyle('tint', e.target.value)}
            />
            <input
              type="range"
              min="0"
              max="1"
              step="0.05"
              value={style.tintOpacity ?? 0.3}
              onChange={(e) => updateStyle('tintOpacity', parseFloat(e.target.value))}
            />
          </div>
          <div className={styles.controlRow}>
            <label>Brightness</label>
            <input
              type="range"
              min="50"
              max="150"
              value={style.brightness ?? 100}
              onChange={(e) => updateStyle('brightness', parseInt(e.target.value, 10))}
            />
          </div>
          <div className={styles.controlRow}>
            <label>Contrast</label>
            <input
              type="range"
              min="50"
              max="150"
              value={style.contrast ?? 100}
              onChange={(e) => updateStyle('contrast', parseInt(e.target.value, 10))}
            />
          </div>
          <div className={styles.controlRow}>
            <label>Saturation</label>
            <input
              type="range"
              min="0"
              max="200"
              value={style.saturation ?? 100}
              onChange={(e) => updateStyle('saturation', parseInt(e.target.value, 10))}
            />
          </div>
          <div className={styles.controlRow}>
            <label>
              <input
                type="checkbox"
                checked={duotoneEnabled || false}
                onChange={(e) => updateDuotone('enabled', e.target.checked)}
              />
              Duotone
            </label>
            {duotoneEnabled && (
              <>
                <input
                  type="color"
                  value={style.duotone?.color1 || '#E4D0CF'}
                  onChange={(e) => updateDuotone('color1', e.target.value)}
                />
                <input
                  type="color"
                  value={style.duotone?.color2 || '#CD2A2B'}
                  onChange={(e) => updateDuotone('color2', e.target.value)}
                />
              </>
            )}
          </div>
        </div>
      )}

      {!current.src && (
        <button type="button" className={styles.choosePhotoBtn} onClick={() => setShowPicker(true)}>
          Choose photo
        </button>
      )}

      {showPicker && (
        <div className={styles.pickerOverlay} onClick={() => setShowPicker(false)}>
          <div className={styles.pickerModal} onClick={(e) => e.stopPropagation()}>
            <h4>Add photo</h4>
            <p>Placeholder or upload:</p>
            <div className={styles.placeholderGrid}>
              {PLACEHOLDER_PHOTOS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  className={styles.placeholderBtn}
                  onClick={() => setPhotoSrc(p.src)}
                >
                  <img src={p.src} alt={p.label} />
                  <span>{p.label}</span>
                </button>
              ))}
            </div>
            <label className={styles.uploadLabel}>
              Or upload image
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const f = e.target.files?.[0];
                  if (f) {
                    const r = new FileReader();
                    r.onload = () => setPhotoSrc(r.result);
                    r.readAsDataURL(f);
                  }
                }}
              />
            </label>
            <button type="button" className={styles.pickerClose} onClick={() => setShowPicker(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
