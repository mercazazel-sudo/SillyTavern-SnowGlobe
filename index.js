/** Точка входа. */
import { TAG, report } from './src/guard.js';
import { getSettings, saver } from './src/settings.js';
import { createGlobe } from './src/widget.js';
import { createPanel } from './src/panel.js';

let controller = null;

/** Вызывается Таверной при активации расширения (manifest.json → hooks.activate). */
export async function init() {
  if (controller) return controller;
  const context = globalThis.SillyTavern?.getContext?.();
  if (!context) { report('запуск', new Error('нет SillyTavern.getContext()')); return null; }

  const settings = getSettings(context);
  const save = saver(context);
  let globe, panel;
  try {
    globe = createGlobe(document, { settings, save, onFigure: () => panel?.sync() });
  } catch (error) { report('шар', error); return null; }

  try {
    panel = createPanel(document, { settings, save, globe: () => globe });
  } catch (error) { report('настройки', error); }

  controller = { stop() { panel?.remove(); globe.destroy(); controller = null; } };
  console.info(`${TAG} запущено`);
  return controller;
}
