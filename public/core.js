export const fit = (w, h, max) => {
  const k = max ? Math.min(1, max / Math.max(w, h)) : 1;
  return [Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k))];
};
export const size = n => n < 1048576 ? Math.max(1, Math.round(n / 1024)) + ' KB' : (n / 1048576).toFixed(1) + ' MB';
export const outName = (name, type) => name.replace(/\.[^.]+$/, '') + '-kichik.' + (type === 'image/webp' ? 'webp' : type === 'image/png' ? 'png' : 'jpg');

// encode(w, h, sifat) → {size}. Chegaraga sig‘guncha avval sifat, keyin o‘lcham kamaytiriladi.
export async function toTarget(encode, w, h, limit) {
  for (;;) {
    let lo = 0.4, hi = 0.92, best;
    for (let i = 0; i < 6; i++) {
      const q = (lo + hi) / 2, blob = await encode(w, h, q);
      if (blob.size <= limit) { best = blob; lo = q; } else hi = q;
    }
    best ||= await encode(w, h, 0.4).then(b => b.size <= limit ? b : null);
    if (best) return { blob: best, w, h };
    if (Math.max(w, h) <= 200) return { blob: await encode(w, h, 0.4), w, h };
    w = Math.max(1, Math.round(w * 0.8)); h = Math.max(1, Math.round(h * 0.8));
  }
}
