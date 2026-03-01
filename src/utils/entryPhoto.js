import { DEFAULT_PHOTO_STYLE } from '../constants';

export function normalizePhoto(photo) {
  if (!photo) return null;
  const style = photo.style || {};
  return {
    src: photo.src,
    style: {
      tint: style.tint ?? DEFAULT_PHOTO_STYLE.tint,
      tintOpacity: style.tintOpacity ?? DEFAULT_PHOTO_STYLE.tintOpacity,
      brightness: style.brightness ?? DEFAULT_PHOTO_STYLE.brightness,
      contrast: style.contrast ?? DEFAULT_PHOTO_STYLE.contrast,
      saturation: style.saturation ?? DEFAULT_PHOTO_STYLE.saturation,
      duotone: style.duotone ?? { ...DEFAULT_PHOTO_STYLE.duotone },
    },
  };
}

export function photoStyleToCss(style) {
  if (!style) return {};
  const s = style;
  const filter = [
    `brightness(${(s.brightness ?? 100) / 100})`,
    `contrast(${(s.contrast ?? 100) / 100})`,
    `saturate(${(s.saturation ?? 100) / 100})`,
  ].join(' ');
  return {
    filter,
    '--tint': s.tint || '#F897A8',
    '--tint-opacity': s.tintOpacity ?? 0.3,
  };
}
