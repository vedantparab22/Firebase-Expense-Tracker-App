export interface Transaction {
  id: string;
  merchant: string;
  description?: string;
  category: string;
  amount: number;
  date: string;
  type: 'expense' | 'income';
  icon?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  type: 'expense' | 'income';
  budgetLimit: number | null;
  spent: number;
  icon: string;
  color: string;
}

export interface ChartData {
  name: string;
  value: number;
}

export interface ExpenseFormData {
  merchant: string;
  amount: string;
  date: string;
  category: string;
  notes: string;
}
