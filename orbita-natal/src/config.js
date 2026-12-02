/* Aprovação: só itens com approved:true aparecem. Edite aqui após a decisão. */
export const ITEMS = {
  tree:    { approved: true,  file: 'tree.webp',    place: 'bottom-left',  w: 'clamp(110px,14vw,220px)', anim: 'grow',  hover: 'twinkle' },
  snowman: { approved: true,  file: 'snowman.webp', place: 'bottom-right', w: 'clamp(90px,11vw,170px)',  anim: 'slide', hover: 'wave' },
  garland: { approved: true,  file: 'garland.webp', place: 'top',          w: 'clamp(260px,46vw,720px)', anim: 'drop',  hover: 'sway' },
  gifts:   { approved: false, file: 'gifts.webp',   place: 'bottom-left2', w: 'clamp(80px,9vw,140px)',   anim: 'pop',   hover: 'bounce' },
  bells:   { approved: false, file: 'bells.webp',   place: 'top-right',    w: 'clamp(60px,7vw,110px)',   anim: 'drop',  hover: 'ring' },
  wreath:  { approved: false, file: 'wreath.webp',  place: 'top-left',     w: 'clamp(70px,8vw,120px)',   anim: 'spin',  hover: 'spin' },
  sleigh:  { approved: false, file: 'sleigh.webp',  place: 'sky',          w: 'clamp(140px,20vw,300px)', anim: 'fly',   hover: 'none' },
};
export const SEASON = { start: '12-01', end: '01-06' };
export function inSeason(date, s = SEASON) {
  const md = String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
  return s.start <= s.end ? md >= s.start && md <= s.end : md >= s.start || md <= s.end;
}
export const approvedItems = (items = ITEMS) => Object.entries(items).filter(([, v]) => v.approved).map(([k, v]) => ({ id: k, ...v }));
export function shouldRun({ date = new Date(), pref = null, reduced = false, saveData = false } = {}) {
  if (pref === 'off') return false;
  if (pref === 'on') return true;
  return inSeason(date) && !saveData;
}
export const flakeCount = (width, reduced) => (reduced ? 0 : Math.min(90, Math.round(width / 18)));
