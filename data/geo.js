/* Країни присутності — список-підпис під глобусом у секції "Where we operate".
   pin: { x, y } — приблизна позиція шпильки на глобусі (assets/globe.svg),
   у відсотках від контейнера .worldmap. Підібрано на око під поточний
   globe.svg і translateX(14%) на ньому — якщо картинку глобуса замінять
   чи зсув зміниться, координати треба звірити заново. */

export const PLACES = [
  { id: 'fr', role: 'source', label: { ru: 'Франция', en: 'France' }, pin: { x: 52, y: 39 } },
  { id: 'mx', role: 'source', label: { ru: 'Мексика', en: 'Mexico' }, pin: { x: 33, y: 52 } },
  { id: 'md', role: 'source', label: { ru: 'Молдова', en: 'Moldova' }, pin: { x: 67, y: 41 } },
  { id: 'az', role: 'hub', label: { ru: 'Азербайджан', en: 'Azerbaijan' }, pin: { x: 73, y: 50 } },
  { id: 'kz', role: 'market', label: { ru: 'Казахстан', en: 'Kazakhstan' }, pin: { x: 83, y: 38 } },
  { id: 'uz', role: 'market', label: { ru: 'Узбекистан', en: 'Uzbekistan' }, pin: { x: 80, y: 58 } }
];
