import React from 'react';
import { ShoppingCart, Home, Briefcase, Film, Car, Edit, Trash2, Search, Plus, ChevronDown } from 'lucide-react';
import { Category } from '../types';

const Categories: React.FC = () => {
  const categories: Category[] = [
    { id: '1', name: 'Groceries', description: 'Weekly shopping & food', type: 'expense', budgetLimit: 500, spent: 300, icon: 'shopping-cart', color: 'orange' },
    { id: '2', name: 'Rent & Utilities', description: 'Monthly housing costs', type: 'expense', budgetLimit: 1200, spent: 1200, icon: 'home', color: 'blue' },
    { id: '3', name: 'Salary', description: 'Primary income source', type: 'income', budgetLimit: null, spent: 0, icon: 'briefcase', color: 'green' },
    { id: '4', name: 'Entertainment', description: 'Movies, games & fun', type: 'expense', budgetLimit: 200, spent: 150, icon: 'film', color: 'purple' },
  ];

  const getIcon = (name: string, color: string) => {
    const className = `text-${color}-600 dark:text-${color}-400`;
    switch(name) {
      case 'shopping-cart': return <ShoppingCart className={className} />;
      case 'home': return <Home className={className} />;
      case 'briefcase': return <Briefcase className={className} />;
      case 'film': return <Film className={className} />;
      default: return <Car className={className} />;
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto p-4 md:p-8">
      <div className="w-full max-w-[1200px] mx-auto flex flex-col gap-6">
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
          <div className="flex flex-col gap-1 max-w-2xl">
            <h1 className="text-3xl md:text-4xl font-black text-slate-900 dark:text-white tracking-tight">Manage Categories</h1>
            <p className="text-slate-500 dark:text-slate-400 text-base">Organize your spending by defining custom categories and budget limits.</p>
          </div>
          <button className="flex items-center justify-center gap-2 h-11 px-6 bg-primary hover:bg-primary/90 text-white text-sm font-bold rounded-lg transition-all shadow-lg shadow-primary/20 shrink-0">
            <Plus size={20} />
            <span>Add Category</span>
          </button>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 p-4 shadow-sm flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative w-full md:max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input className="w-full pl-10 pr-4 h-10 bg-slate-50 dark:bg-slate-800/50 border-none rounded-lg text-sm text-slate-900 dark:text-white placeholder:text-slate-400 focus:ring-2 focus:ring-primary/50 transition-all outline-none" placeholder="Search categories by name..." type="text" />
          </div>
          <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
             <button className="flex items-center gap-2 px-3 h-9 bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-300 transition-colors shrink-0">
                <span>Type: All</span>
                <ChevronDown size={16} />
             </button>
          </div>
        </div>

        <div className="bg-surface-light dark:bg-surface-dark rounded-xl border border-gray-200 dark:border-gray-800 shadow-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-gray-200 dark:border-gray-700">
                <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Category</th>
                <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Type</th>
                <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500">Budget Limit</th>
                <th className="py-3 px-4 text-xs font-semibold uppercase tracking-wider text-slate-500 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {categories.map((cat) => (
                <tr key={cat.id} className="group hover:bg-slate-50 dark:hover:bg-slate-800/30 transition-colors">
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">
                      <div className={`size-10 rounded-full flex items-center justify-center bg-${cat.color}-100 dark:bg-${cat.color}-900/30`}>
                        {getIcon(cat.icon, cat.color)}
                      </div>
                      <div>
                        <p className="font-semibold text-slate-900 dark:text-white">{cat.name}</p>
                        <p className="text-xs text-slate-500">{cat.description}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${cat.type === 'expense' ? 'bg-red-100 text-red-800' : 'bg-green-100 text-green-800'}`}>
                      {cat.type === 'expense' ? 'Expense' : 'Income'}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-600 dark:text-slate-300 font-medium">
                     {cat.budgetLimit ? `$${cat.budgetLimit.toFixed(2)}` : <span className="italic text-slate-400">No limit</span>}
                  </td>
                  <td className="px-4 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button className="p-2 rounded-lg text-slate-400 hover:text-primary hover:bg-primary/10 transition-colors">
                        <Edit size={18} />
                      </button>
                      <button className="p-2 rounded-lg text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Categories;
