import type { Account, Bill, Budget, Goal, Transaction } from './types';

export const categories = ['Housing', 'Food & Groceries', 'Transportation', 'Utilities', 'Healthcare', 'Education', 'Shopping', 'Entertainment', 'Travel', 'Insurance', 'Investments', 'Loan Payments', 'Other'];
export const incomeCategories = ['Salary', 'Freelance', 'Business', 'Rental', 'Interest', 'Dividends', 'Other'];
export const methods = ['UPI', 'Cash', 'Debit Card', 'Credit Card', 'Bank Transfer', 'Net Banking', 'Cheque'];
export const seedAccounts: Account[] = [
  { id: 'a-current', name: 'Primary Account', institution: 'HDFC Bank', kind: 'asset', type: 'Current Account', openingBalance: 146500, color: '#24395e', accountNumber: '•• 4821' },
  { id: 'a-savings', name: 'Savings Account', institution: 'ICICI Bank', kind: 'asset', type: 'Savings Account', openingBalance: 528000, color: '#547a70', accountNumber: '•• 0936' },
  { id: 'a-card', name: 'Signature Card', institution: 'HDFC Bank', kind: 'liability', type: 'Credit Card', openingBalance: 18400, color: '#9a7950', accountNumber: '•• 6610' },
  { id: 'a-cash', name: 'Daily Cash', institution: 'On hand', kind: 'asset', type: 'Cash Wallet', openingBalance: 12500, color: '#8b8d7d' },
  { id: 'a-axis', name: 'Everyday Savings', institution: 'Axis Bank', kind: 'asset', type: 'Savings Account', openingBalance: 225000, color: '#8a69ba', accountNumber: '•• 7418' },
  { id: 'a-cash-travel', name: 'Travel Cash', institution: 'On hand', kind: 'asset', type: 'Cash Wallet', openingBalance: 3500, color: '#c28b55' },
  { id: 'a-fd', name: 'Fixed Deposit', institution: 'SBI', kind: 'asset', type: 'Fixed Deposit', openingBalance: 350000, color: '#9b8a68', accountNumber: '•• 2284' },
];
const tx = (id: string, title: string, amount: number, type: Transaction['type'], category: string, accountId: string, date: string, method: string, extra: Partial<Transaction> = {}): Transaction => ({ id, title, amount, type, category, accountId, date, method, ...extra });
export const seedTransactions: Transaction[] = [
  tx('t-01','Monthly salary',185000,'income','Salary','a-current','2026-12-01','Bank Transfer',{recurring:true,notes:'December payroll'}),
  tx('t-02','Apartment rent',38000,'expense','Housing','a-current','2026-12-02','Bank Transfer',{recurring:true}),
  tx('t-03','Groceries & provisions',6840,'expense','Food & Groceries','a-current','2026-12-02','UPI'),
  tx('t-04','Fuel',2450,'expense','Transportation','a-current','2026-12-02','UPI'),
  tx('t-05','Electricity bill',3260,'expense','Utilities','a-current','2026-12-03','UPI',{recurring:true}),
  tx('t-06','Index fund SIP',20000,'expense','Investments','a-current','2026-12-03','Bank Transfer',{recurring:true}),
  tx('t-07','Health insurance',14600,'expense','Insurance','a-card','2026-12-03','Credit Card',{recurring:true}),
  tx('t-08','Dividend income',4200,'income','Dividends','a-savings','2026-11-22','Bank Transfer'),
  tx('t-09','Monthly salary',185000,'income','Salary','a-current','2026-11-01','Bank Transfer',{recurring:true}),
  tx('t-10','Apartment rent',38000,'expense','Housing','a-current','2026-11-02','Bank Transfer',{recurring:true}),
  tx('t-11','Groceries & provisions',11250,'expense','Food & Groceries','a-current','2026-11-06','UPI'),
  tx('t-12','Dining',3800,'expense','Entertainment','a-card','2026-11-09','Credit Card'),
  tx('t-13','Health insurance',14600,'expense','Insurance','a-card','2026-11-12','Credit Card',{recurring:true}),
  tx('t-14','Freelance project',24000,'income','Freelance','a-savings','2026-11-15','Bank Transfer'),
  tx('t-15','Fuel & tolls',5200,'expense','Transportation','a-current','2026-11-18','UPI'),
  tx('t-16','To savings',45000,'transfer','Transfer','a-current','2026-11-05','Bank Transfer',{toAccountId:'a-savings'}),
  tx('t-17','Card settlement',18000,'transfer','Transfer','a-current','2026-11-20','Bank Transfer',{toAccountId:'a-card'}),
  tx('t-18','Monthly salary',180000,'income','Salary','a-current','2026-10-01','Bank Transfer',{recurring:true}),
  tx('t-19','Apartment rent',38000,'expense','Housing','a-current','2026-10-02','Bank Transfer',{recurring:true}),
  tx('t-20','Groceries',9800,'expense','Food & Groceries','a-current','2026-10-07','UPI'),
  tx('t-21','Quarterly bonus',45000,'income','Business','a-savings','2026-10-18','Bank Transfer'),
  tx('t-22','Weekend travel',12800,'expense','Travel','a-card','2026-10-23','Credit Card'),
  tx('t-23','Monthly salary',178000,'income','Salary','a-current','2026-09-01','Bank Transfer',{recurring:true}),
  tx('t-24','Apartment rent',38000,'expense','Housing','a-current','2026-09-02','Bank Transfer',{recurring:true}),
  tx('t-25','School fees',18000,'expense','Education','a-current','2026-09-05','Bank Transfer'),
  tx('t-26','Monthly salary',178000,'income','Salary','a-current','2026-08-01','Bank Transfer',{recurring:true}),
  tx('t-27','Apartment rent',38000,'expense','Housing','a-current','2026-08-02','Bank Transfer',{recurring:true}),
  tx('t-28','Dividend income',3800,'income','Dividends','a-savings','2026-08-20','Bank Transfer'),
  tx('t-29','Monthly salary',175000,'income','Salary','a-current','2026-07-01','Bank Transfer',{recurring:true}),
  tx('t-30','Apartment rent',38000,'expense','Housing','a-current','2026-07-02','Bank Transfer',{recurring:true}),
];
export const seedBudgets: Budget[] = [
  {category:'Housing',limit:40000},{category:'Food & Groceries',limit:16000},{category:'Transportation',limit:7000},
  {category:'Utilities',limit:5000},{category:'Healthcare',limit:6000},{category:'Education',limit:12000},
  {category:'Shopping',limit:8000},{category:'Entertainment',limit:5000},{category:'Travel',limit:10000},
  {category:'Insurance',limit:15000},{category:'Investments',limit:25000},{category:'Loan Payments',limit:12000},{category:'Other',limit:5000},
];
export const seedGoals: Goal[] = [
  {id:'g-1',name:'Emergency Reserve',target:600000,saved:382000,dueDate:'2027-06-30',accountId:'a-savings'},
  {id:'g-2',name:'Family Holiday',target:180000,saved:72500,dueDate:'2027-10-01',accountId:'a-savings'},
  {id:'g-3',name:'Home Upgrade',target:350000,saved:112000,dueDate:'2028-03-31',accountId:'a-fd'},
];
export const seedBills: Bill[] = [
  {id:'b-1',name:'Apartment rent',category:'Housing',amount:38000,dueDate:'2026-12-05',frequency:'Monthly',accountId:'a-current',status:'Upcoming'},
  {id:'b-2',name:'Broadband & mobile',category:'Utilities',amount:1899,dueDate:'2026-12-08',frequency:'Monthly',accountId:'a-current',status:'Upcoming'},
  {id:'b-3',name:'Life insurance',category:'Insurance',amount:8200,dueDate:'2026-12-14',frequency:'Monthly',accountId:'a-savings',status:'Upcoming'},
  {id:'b-4',name:'Vehicle EMI',category:'Loan Payments',amount:14500,dueDate:'2026-12-18',frequency:'Monthly',accountId:'a-current',status:'Upcoming'},
  {id:'b-5',name:'Electricity',category:'Utilities',amount:3260,dueDate:'2026-12-03',frequency:'Monthly',accountId:'a-current',status:'Paid'},
];
