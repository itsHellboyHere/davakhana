const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export const rupees = (n: number) => money.format(n);

export const monthYear = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });

const day = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
export const daysFromNow = (d: Date) => Math.round((day(d) - day(new Date())) / 86_400_000);
export const shortDate = (d: Date) => d.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' });

export function dayAndTime(iso: string) {
  const d = new Date(iso), ago = -daysFromNow(d);
  const time = d.toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
  return `${ago === 0 ? 'today' : ago === 1 ? 'yesterday' : shortDate(d)} at ${time}`;
}
