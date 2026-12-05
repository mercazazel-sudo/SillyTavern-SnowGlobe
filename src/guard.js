/** Ошибки пишутся в консоль с меткой расширения и не роняют Таверну. */
export const TAG = '[СнежныйШар]';

export function report(where, error) {
  console.error(`${TAG} ${where}:`, error);
}
