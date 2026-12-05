/** Блок настроек в списке расширений. */
import { FIGURES } from './settings.js';

export function createPanel(doc, { settings, save, globe }) {
  const host = doc.querySelector('#extensions_settings2') ?? doc.querySelector('#extensions_settings');
  if (!host) throw new Error('не найдена колонка настроек расширений');

  const box = doc.createElement('div');
  box.className = 'extension_container';
  box.innerHTML = `
    <div class="inline-drawer snowglobe-panel">
      <div class="inline-drawer-toggle inline-drawer-header">
        <b>Снежный шар</b>
        <div class="inline-drawer-icon fa-solid fa-circle-chevron-down down"></div>
      </div>
      <div class="inline-drawer-content">
        <label class="snowglobe-row">
          <span>Показывать шар</span>
          <input type="checkbox" role="switch" class="snowglobe-switch" data-key="enabled">
        </label>
        <label class="snowglobe-row">
          <span>Масштаб, %</span>
          <input type="range" min="60" max="200" step="10" data-key="scale">
        </label>
        <label class="snowglobe-row">
          <span>Фигурка внутри</span>
          <select class="text_pole" data-key="figure"></select>
        </label>
        <small>Нажатие: встряхнуть. Перетаскивание: переместить. Долгое нажатие: фигурки и булавка. Закреплённый шар ходит за пальцем по кругу на месте.</small>
        <div class="snowglobe-row">
          <button type="button" class="menu_button" data-act="shake">Встряхнуть</button>
          <button type="button" class="menu_button" data-act="home">Вернуть в угол</button>
        </div>
      </div>
    </div>`;
  host.append(box);

  const toggle = box.querySelector('[data-key="enabled"]');
  const range = box.querySelector('[data-key="scale"]');
  const select = box.querySelector('[data-key="figure"]');
  for (const [value, { label }] of Object.entries(FIGURES)) select.append(new doc.defaultView.Option(label, value));
  const sync = () => {
    toggle.checked = !!settings.enabled;
    range.value = String(settings.scale);
    select.value = settings.figure;
  };
  sync();

  const change = (el, type, key, read) => el.addEventListener(type, () => {
    settings[key] = read();
    save();
    globe().apply();
  });
  change(toggle, 'change', 'enabled', () => toggle.checked);
  change(range, 'input', 'scale', () => Number(range.value));
  change(select, 'change', 'figure', () => select.value);
  box.querySelector('[data-act="shake"]').addEventListener('click', () => globe().shake());
  box.querySelector('[data-act="home"]').addEventListener('click', () => globe().goHome());

  return { sync, remove: () => box.remove() };
}
