export type TransactionType = 'income' | 'expense' | 'transfer';
export type AccountKind = 'asset' | 'liability';
export type Transaction = {
  id: string; title: string; amount: number; type: TransactionType; category: string;
  accountId: string; toAccountId?: string; date: string; method: string; notes?: string; recurring?: boolean;
};
export type Account = {
  id: string; name: string; institution: string; kind: AccountKind; type: string;
  openingBalance: number; color: string; accountNumber?: string;
};
export type Budget = { category: string; limit: number };
export type Goal = { id: string; name: string; target: number; saved: number; dueDate: string; accountId: string };
export type Bill = {
  id: string; name: string; category: string; amount: number; dueDate: string;
  frequency: 'Monthly' | 'Quarterly' | 'Yearly'; accountId: string; status: 'Upcoming' | 'Paid';
};
export type ModalKind = 'transaction' | 'account' | 'goal' | 'bill' | 'category' | null;
