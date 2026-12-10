import { toPng } from 'html-to-image';

const SITE = 'https://dc-wrapped-ui.pages.dev';

/** PNG data URL of `node` at 2x, on the page's black so the card's shadow shows. */
export function captureCard(node) {
  return toPng(node, {
    pixelRatio: 2,
    backgroundColor: '#0b0b0c',
    style: { padding: '16px 22px 22px 16px', margin: '0' },
    width: node.offsetWidth + 38,
    height: node.offsetHeight + 38,
    cacheBust: true,
  });
}

function download(dataUrl, filename) {
  const a = document.createElement('a');
  a.href = dataUrl;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/**
 * mode 'share' uses the share sheet when the browser can share files, else downloads.
 * mode 'save' always downloads. Returns a short message for the toast.
 */
export async function shareCard(node, { filename, title, mode = 'share' }) {
  const dataUrl = await captureCard(node);
  if (mode === 'share' && navigator.canShare) {
    const blob = await (await fetch(dataUrl)).blob();
    const file = new File([blob], filename, { type: 'image/png' });
    if (navigator.canShare({ files: [file] })) {
      try {
        await navigator.share({ files: [file], title, text: `${title} · ${SITE}` });
        return null;
      } catch (err) {
        if (err.name === 'AbortError') return null;
      }
    }
  }
  download(dataUrl, filename);
  return mode === 'share' ? 'Image saved. Post it with #DCWrapped2026.' : 'Image saved.';
}
