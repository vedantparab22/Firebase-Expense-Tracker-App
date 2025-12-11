import React from 'react';
import { Plus, Bell, Wallet, TrendingUp, TrendingDown, MoreVertical, Filter, ShoppingBag, Briefcase, Coffee, Tv } from 'lucide-react';
import { AreaChart, Area, XAxis, Tooltip, ResponsiveContainer } from 'recharts';
import { Transaction } from '../types';

interface DashboardProps {
  transactions: Transaction[];
  onOpenAddModal: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ transactions, onOpenAddModal }) => {
  // Mock data for chart
  const chartData = [
    { name: 'Mon', value: 2400 },
    { name: 'Tue', value: 1398 },
    { name: 'Wed', value: 9800 },
    { name: 'Thu', value: 3908 },
    { name: 'Fri', value: 4800 },
    { name: 'Sat', value: 3800 },
    { name: 'Sun', value: 4300 },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden relative">
      {/* Header */}
      <header className="bg-background-light dark:bg-background-dark shrink-0 px-8 py-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white">Dashboard</h1>
            <p className="text-slate-500 dark:text-slate-400 mt-1">Welcome back, Alex. Here is your financial overview.</p>
          </div>
          <div className="flex items-center gap-3">
            <button className="h-10 w-10 flex items-center justify-center rounded-lg border border-gray-200 dark:border-gray-700 bg-surface-light dark:bg-surface-dark text-slate-500 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
              <Bell size={20} />
            </button>
            <button 
              onClick={onOpenAddModal}
              className="flex items-center justify-center gap-2 h-10 px-5 bg-primary hover:bg-blue-700 text-white rounded-lg text-sm font-bold transition-colors shadow-lg shadow-primary/30"
            >
              <Plus size={20} />
              <span>Add Money</span>
            </button>
          </div>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-8 pb-8">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
          {/* Stats Row */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="flex flex-col gap-1 p-6 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Total Balance</p>
                <div className="p-2 rounded-full bg-blue-50 dark:bg-blue-900/20 text-primary">
                  <Wallet size={20} />
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">$12,450.00</p>
              <p className="text-slate-500 text-xs mt-2 flex items-center gap-1">
                <span className="text-green-600 dark:text-green-400 font-medium">↑ 12%</span> vs last month
              </p>
            </div>
            <div className="flex flex-col gap-1 p-6 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Monthly Income</p>
                <div className="p-2 rounded-full bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                  <TrendingUp size={20} />
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">$4,200.00</p>
              <p className="text-slate-500 text-xs mt-2 flex items-center gap-1">
                <span className="text-green-600 dark:text-green-400 font-medium">+5%</span> from last month
              </p>
            </div>
            <div className="flex flex-col gap-1 p-6 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center justify-between mb-2">
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium">Monthly Expenses</p>
                <div className="p-2 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                  <TrendingDown size={20} />
                </div>
              </div>
              <p className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">$2,100.00</p>
              <p className="text-slate-500 text-xs mt-2 flex items-center gap-1">
                <span className="text-red-600 dark:text-red-400 font-medium">-2%</span> from last month
              </p>
            </div>
          </section>

          {/* Charts & Side Widgets */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Chart */}
            <section className="lg:col-span-2 rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 p-6 flex flex-col h-[360px]">
              <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
                <div>
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white">Spending Activity</h3>
                  <p className="text-slate-500 dark:text-slate-400 text-sm">Last 30 days overview</p>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold text-slate-900 dark:text-white">$2,100</span>
                  <span className="px-2 py-1 rounded bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 text-xs font-bold">-2.4%</span>
                </div>
              </div>
              <div className="flex-1 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={chartData}>
                    <defs>
                      <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#195de6" stopOpacity={0.2}/>
                        <stop offset="95%" stopColor="#195de6" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <Tooltip 
                      contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                      cursor={{ stroke: '#195de6', strokeWidth: 1 }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#195de6" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
              <div className="flex justify-between mt-4 px-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(day => (
                  <span key={day} className="text-xs font-semibold text-slate-500">{day}</span>
                ))}
              </div>
            </section>

            {/* Budget Progress Widget */}
            <section className="rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 p-6 flex flex-col gap-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">Monthly Budget</h3>
                <button className="text-primary text-sm font-medium hover:underline">See All</button>
              </div>
              
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Food & Dining</span>
                    </div>
                    <span className="text-slate-500">$450 / $600</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-blue-500 w-[75%] rounded-full"></div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-purple-500"></div>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Transport</span>
                    </div>
                    <span className="text-slate-500">$120 / $200</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-purple-500 w-[60%] rounded-full"></div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <div className="flex justify-between text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-orange-400"></div>
                      <span className="font-medium text-slate-700 dark:text-slate-300">Entertainment</span>
                    </div>
                    <span className="text-slate-500">$280 / $300</span>
                  </div>
                  <div className="h-2 w-full bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                    <div className="h-full bg-orange-400 w-[93%] rounded-full"></div>
                  </div>
                </div>
              </div>

              <div className="mt-auto p-4 rounded-lg bg-gray-50 dark:bg-gray-800/50 border border-gray-100 dark:border-gray-700/50">
                <div className="flex items-center gap-3">
                  <span className="text-orange-500 font-bold text-xl">!</span>
                  <div>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">Close to limit</p>
                    <p className="text-xs text-slate-500">Entertainment budget is 93% used.</p>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* Recent Transactions Table */}
          <section className="rounded-xl bg-surface-light dark:bg-surface-dark shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
            <div className="p-6 border-b border-gray-100 dark:border-gray-800 flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
              <div className="flex gap-2">
                <button className="p-2 text-slate-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                  <Filter size={20} />
                </button>
                <button className="p-2 text-slate-500 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg">
                  <MoreVertical size={20} />
                </button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 dark:bg-gray-800/30 text-xs font-medium text-slate-500 uppercase tracking-wider">
                    <th className="px-6 py-4 rounded-tl-lg">Transaction</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4 rounded-tr-lg text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
                  {transactions.map(tx => (
                    <tr key={tx.id} className="group hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center 
                            ${tx.category === 'Shopping' ? 'bg-red-100 text-red-600' : 
                              tx.category === 'Income' ? 'bg-green-100 text-green-600' : 
                              tx.category === 'Food & Dining' ? 'bg-orange-100 text-orange-600' :
                              'bg-purple-100 text-purple-600'}`}>
                              {tx.category === 'Shopping' ? <ShoppingBag size={20}/> : 
                               tx.category === 'Income' ? <Briefcase size={20}/> :
                               tx.category === 'Food & Dining' ? <Coffee size={20}/> :
                               <Tv size={20}/>}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-900 dark:text-white">{tx.merchant}</p>
                            <p className="text-xs text-slate-500">{tx.description || tx.category}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                          ${tx.type === 'income' ? 'bg-blue-50 text-blue-700' : 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300'}`}>
                          {tx.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm text-slate-500">{tx.date}</td>
                      <td className="px-6 py-4 text-right">
                        <span className={`text-sm font-bold ${tx.type === 'income' ? 'text-green-600' : 'text-slate-900 dark:text-white'}`}>
                          {tx.type === 'income' ? '+' : '-'}${tx.amount.toFixed(2)}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
