type P = { size?: number };
const base = (size: number) => ({ width: size, height: size, viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, 'aria-hidden': true });

export const SearchIcon = ({ size = 20 }: P) => <svg {...base(size)}><circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" /></svg>;
export const ListIcon = ({ size = 20 }: P) => <svg {...base(size)}><rect x="5" y="3" width="14" height="18" rx="2" /><path d="M9 8h6M9 12h6M9 16h3" /></svg>;
export const CloseIcon = ({ size = 20 }: P) => <svg {...base(size)}><path d="M6 6l12 12M18 6 6 18" /></svg>;
export const PlusIcon = ({ size = 16 }: P) => <svg {...base(size)} strokeWidth={2.6}><path d="M12 5v14M5 12h14" /></svg>;
export const MinusIcon = ({ size = 16 }: P) => <svg {...base(size)} strokeWidth={2.6}><path d="M5 12h14" /></svg>;
