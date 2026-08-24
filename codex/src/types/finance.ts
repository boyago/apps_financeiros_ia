export const CATEGORIES = [
  'Salário',
  'Alimentação',
  'Transporte',
  'Moradia',
  'Lazer',
  'Saúde',
  'Educação',
  'Outros',
] as const;

export type Category = (typeof CATEGORIES)[number];
export type TransactionType = 'income' | 'expense';

export type Transaction = {
  id: string;
  type: TransactionType;
  description: string;
  amount: number;
  category: Category;
  date: string;
  note?: string;
};

export type TransactionDraft = Omit<Transaction, 'id'>;

export type TransactionFilter = 'all' | TransactionType;
