import type { Account, Transaction } from './types';

export const today = () => { const d=new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
export const currentMonth = () => today().slice(0,7);
export const monthKey = (date: Date) => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}`;
export const addMonths = (key: string, delta: number) => { const [y,m] = key.split('-').map(Number); return monthKey(new Date(y,m-1+delta,1)); };
export const monthLabel = (key: string, short = false) => { const [y,m] = key.split('-').map(Number); return new Date(y,m-1,1).toLocaleDateString('en-IN',short?{month:'short'}:{month:'long',year:'numeric'}); };
export const dateLabel = (iso: string) => { if (!iso) return '—'; const [y,m,d] = iso.split('-').map(Number); return new Date(y,m-1,d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}); };
export const uid = () => `${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}`;
export function money(value: number, currency?: string, compact = false) {
  currency = currency || (typeof localStorage !== 'undefined' ? localStorage.getItem('wealth-ledger.currency') || 'INR' : 'INR');
  if (compact && Math.abs(value) >= 10000000) return `${value < 0 ? '−' : ''}${new Intl.NumberFormat('en-IN',{maximumFractionDigits:1}).format(Math.abs(value)/10000000)} Cr`;
  if (compact && Math.abs(value) >= 100000) return `${value < 0 ? '−' : ''}${new Intl.NumberFormat('en-IN',{maximumFractionDigits:1}).format(Math.abs(value)/100000)} L`;
  return new Intl.NumberFormat('en-IN',{style:'currency',currency,maximumFractionDigits:0}).format(value);
}
export function currencySymbol(currency?: string) { const code=currency || (typeof localStorage !== 'undefined' ? localStorage.getItem('wealth-ledger.currency') || 'INR' : 'INR'); return new Intl.NumberFormat('en-IN',{style:'currency',currency:code,maximumFractionDigits:0}).formatToParts(0).find(p=>p.type==='currency')?.value || code; }
export function accountBalances(accounts: Account[], transactions: Transaction[], throughMonth = '9999-12') {
  const balances: Record<string,number> = Object.fromEntries(accounts.map(a=>[a.id,a.openingBalance]));
  transactions.filter(t=>t.date.slice(0,7)<=throughMonth).forEach(t=>{
    const from = accounts.find(a=>a.id===t.accountId);
    if (!from) return;
    if (t.type==='income') balances[t.accountId] += from.kind==='asset' ? t.amount : -t.amount;
    else if (t.type==='expense') balances[t.accountId] += from.kind==='asset' ? -t.amount : t.amount;
    else {
      balances[t.accountId] += from.kind==='asset' ? -t.amount : t.amount;
      const to = accounts.find(a=>a.id===t.toAccountId);
      if (to) balances[to.id] += to.kind==='asset' ? t.amount : -t.amount;
    }
  });
  return balances;
}
export function netWorth(accounts: Account[], transactions: Transaction[], throughMonth = '9999-12') {
  const balances = accountBalances(accounts,transactions,throughMonth);
  const assets = accounts.filter(a=>a.kind==='asset').reduce((n,a)=>n+(balances[a.id]||0),0);
  const liabilities = accounts.filter(a=>a.kind==='liability').reduce((n,a)=>n+(balances[a.id]||0),0);
  return {assets,liabilities,net:assets-liabilities,balances};
}
export function monthSummary(transactions: Transaction[], month: string) {
  const rows = transactions.filter(t=>t.date.slice(0,7)===month);
  const income = rows.filter(t=>t.type==='income').reduce((n,t)=>n+t.amount,0);
  const expense = rows.filter(t=>t.type==='expense').reduce((n,t)=>n+t.amount,0);
  const categories: Record<string,number> = {};
  const sources: Record<string,number> = {};
  rows.forEach(t=>{ if(t.type==='expense') categories[t.category]=(categories[t.category]||0)+t.amount; if(t.type==='income') sources[t.category]=(sources[t.category]||0)+t.amount; });
  return {rows,income,expense,net:income-expense,savingsRate:income?(income-expense)/income:0,categories,sources};
}
export function csvDownload(filename: string, rows: (string|number)[][]) {
  const csv = rows.map(row=>row.map(v=>`"${String(v??'').replace(/"/g,'""')}"`).join(',')).join('\r\n');
  const blob = new Blob([`\uFEFF${csv}`],{type:'text/csv;charset=utf-8;'});
  const url = URL.createObjectURL(blob); const a = document.createElement('a'); a.href=url; a.download=filename; a.click(); URL.revokeObjectURL(url);
}
