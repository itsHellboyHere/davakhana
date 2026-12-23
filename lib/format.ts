const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });
export const rupees = (n: number) => money.format(n);

export const monthYear = (ym: string) =>
  new Date(`${ym}-01T00:00:00Z`).toLocaleDateString('en-IN', { month: 'short', year: 'numeric', timeZone: 'UTC' });
