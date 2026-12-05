/** Настройки живут в extensionSettings.snowglobe: их сохраняет сама Таверна. */
const KEY = 'snowglobe';

/** Фигурки внутри. h: высота в долях радиуса стекла. */
export const FIGURES = Object.freeze({
  tree: { label: 'Ёлка', file: 'tree', h: 1.3 },
  treeWhite: { label: 'Белая ёлка', file: 'tree-white', h: 1.3 },
  deer: { label: 'Олень', file: 'deer-standing', h: 1.12 },
  strenia: { label: 'Стрения', file: 'strenia', h: 1.34 },
});

/** x, y: доля свободного места на экране (0..1). x=1, y=0: правый верхний угол. */
export const DEFAULTS = Object.freeze({ version: 2, enabled: true, scale: 100, figure: 'tree', x: 1, y: 0, pinned: false, at: null });

export function getSettings(context) {
  const store = context.extensionSettings;
  const old = store[KEY] ?? {};
  // настройки первой пробы не годятся: там другие размеры и место
  store[KEY] = old.version === DEFAULTS.version ? { ...DEFAULTS, ...old } : { ...DEFAULTS, enabled: old.enabled ?? true };
  return store[KEY];
}

export const saver = context => () => context.saveSettingsDebounced?.();
