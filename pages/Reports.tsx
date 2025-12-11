import React from 'react';
import { Download, TrendingUp, Calendar, PieChart, ArrowUp, Zap, ArrowRight } from 'lucide-react';
import { BarChart, Bar, ResponsiveContainer, XAxis, Tooltip } from 'recharts';

const Reports: React.FC = () => {
  const data = [
    { name: 'Jan', value: 1200 },
    { name: 'Feb', value: 2100 },
    { name: 'Mar', value: 1800 },
    { name: 'Apr', value: 2600 },
    { name: 'May', value: 2300 },
    { name: 'Jun', value: 3200 },
    { name: 'Jul', value: 2900 },
    { name: 'Aug', value: 3500 },
    { name: 'Sep', value: 2800 },
    { name: 'Oct', value: 3100 },
    { name: 'Nov', value: 4250 },
    { name: 'Dec', value: 3800 },
  ];

  return (
    <div className="flex-1 flex flex-col h-full overflow-hidden bg-background-light dark:bg-background-dark">
       {/* Scrollable Content */}
       <div className="flex-1 overflow-y-auto px-6 py-8">
        <div className="max-w-[1400px] mx-auto flex flex-col gap-6">
          
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-col gap-1">
              <h1 className="text-slate-900 dark:text-white text-3xl font-black tracking-tight">Financial Overview</h1>
              <p className="text-slate-500 dark:text-slate-400 text-base font-normal">Track your spending patterns for October 2023.</p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex bg-white dark:bg-[#1a202c] p-1 rounded-lg border border-gray-200 dark:border-gray-700 shadow-sm">
                <button className="px-4 py-1.5 rounded-md bg-primary/10 text-primary text-sm font-semibold">This Month</button>
                <button className="px-4 py-1.5 rounded-md text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">Last Quarter</button>
                <button className="px-4 py-1.5 rounded-md text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-gray-800 text-sm font-medium transition-colors">YTD</button>
              </div>
              <button className="flex items-center gap-2 bg-white dark:bg-[#1a202c] hover:bg-slate-50 dark:hover:bg-gray-800 border border-gray-200 dark:border-gray-700 text-slate-900 dark:text-white px-4 py-2 rounded-lg text-sm font-bold shadow-sm transition-colors">
                <Download size={18} className="text-slate-500" />
                Export Report
              </button>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: 'Total Spent', value: '$4,250.00', icon: TrendingUp, color: 'emerald', trend: '+5.2%' },
              { label: 'Avg Daily', value: '$137.10', icon: Calendar, color: 'indigo', trend: '+2.1%' },
              { label: 'Budget Used', value: '85%', icon: PieChart, color: 'amber', progress: 85 },
              { label: 'Savings Rate', value: '12%', icon: TrendingUp, color: 'emerald', trend: '+1.5%' },
            ].map((kpi, idx) => (
              <div key={idx} className="bg-white dark:bg-[#1a202c] p-5 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col gap-1">
                <div className="flex justify-between items-start">
                  <p className="text-slate-500 dark:text-slate-400 text-sm font-medium uppercase tracking-wider">{kpi.label}</p>
                  <kpi.icon className={`text-${kpi.color}-500`} size={24} />
                </div>
                <div className="flex items-end gap-2 mt-2">
                  <p className="text-slate-900 dark:text-white text-2xl font-bold tracking-tight">{kpi.value}</p>
                </div>
                {kpi.progress ? (
                   <div className="w-full bg-slate-100 dark:bg-slate-700 rounded-full h-1.5 mt-3">
                     <div className="bg-amber-500 h-1.5 rounded-full" style={{ width: `${kpi.progress}%` }}></div>
                   </div>
                ) : (
                  <div className="flex items-center gap-1 mt-1">
                    <ArrowUp className={`text-${kpi.color}-500`} size={16} />
                    <p className={`text-${kpi.color}-600 text-xs font-semibold`}>{kpi.trend} <span className="text-slate-400 font-normal">vs last month</span></p>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Bento Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Main Trend Chart */}
            <div className="lg:col-span-2 bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col h-[400px]">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-slate-900 dark:text-white font-bold text-lg">Spending History</h3>
                <button className="text-primary text-sm font-medium hover:underline">View Details</button>
              </div>
              <div className="flex-1 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={data}>
                    <Tooltip cursor={{fill: 'transparent'}} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="value" fill="#195de6" radius={[4, 4, 0, 0]} />
                    <XAxis dataKey="name" tick={{fontSize: 12, fill: '#94a3b8'}} axisLine={false} tickLine={false} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Donut Chart */}
            <div className="lg:col-span-1 bg-white dark:bg-[#1a202c] p-6 rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm flex flex-col h-[400px]">
              <h3 className="text-slate-900 dark:text-white font-bold text-lg mb-6">Expense Breakdown</h3>
              <div className="flex-1 flex flex-col items-center justify-center relative">
                 <div className="relative h-48 w-48 rounded-full border-[16px] border-primary/20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-[16px] border-primary border-t-transparent border-l-transparent transform rotate-45"></div>
                    <div className="absolute inset-0 rounded-full border-[16px] border-indigo-400 border-t-transparent border-r-transparent border-b-transparent transform -rotate-12 opacity-80"></div>
                    <div className="flex flex-col items-center">
                      <span className="text-slate-500 text-xs font-medium uppercase">Total</span>
                      <span className="text-slate-900 dark:text-white text-2xl font-bold">$4.2k</span>
                    </div>
                 </div>
              </div>
              <div className="flex flex-col gap-3 mt-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-primary"></div>
                    <span className="text-sm text-slate-600 dark:text-slate-300">Housing</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">45%</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-3 w-3 rounded-full bg-indigo-400"></div>
                    <span className="text-sm text-slate-600 dark:text-slate-300">Food & Dining</span>
                  </div>
                  <span className="text-sm font-semibold text-slate-900 dark:text-white">25%</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-[#1a202c] rounded-xl border border-gray-200 dark:border-gray-700 shadow-sm overflow-hidden flex flex-col">
              <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center">
                 <h3 className="text-slate-900 dark:text-white font-bold text-lg">Highest Transactions</h3>
              </div>
              <table className="w-full text-left text-sm text-slate-600 dark:text-slate-400">
                <thead className="bg-slate-50 dark:bg-slate-800 text-xs uppercase font-medium text-slate-500 dark:text-slate-400">
                  <tr>
                    <th className="px-6 py-4">Merchant</th>
                    <th className="px-6 py-4">Date</th>
                    <th className="px-6 py-4">Category</th>
                    <th className="px-6 py-4 text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-700">
                  <tr>
                    <td className="px-6 py-4 font-medium text-slate-900 dark:text-white">Apple Store</td>
                    <td className="px-6 py-4">Oct 24, 2023</td>
                    <td className="px-6 py-4"><span className="px-2 py-1 bg-slate-100 dark:bg-slate-800 rounded text-xs font-medium">Electronics</span></td>
                    <td className="px-6 py-4 text-right font-semibold text-slate-900 dark:text-white">-$1,299.00</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="flex flex-col gap-6">
               <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 rounded-xl border border-indigo-100 dark:border-indigo-900/30 shadow-sm relative overflow-hidden">
                 <div className="absolute -right-4 -top-4 text-indigo-100 dark:text-indigo-900/20 pointer-events-none">
                    <Zap size={100} />
                 </div>
                 <div className="relative z-10">
                   <div className="flex items-center gap-2 mb-3">
                     <Zap className="text-indigo-600 dark:text-indigo-400" size={20} />
                     <h3 className="text-indigo-900 dark:text-indigo-200 font-bold text-sm uppercase tracking-wide">AI Insights</h3>
                   </div>
                   <p className="text-indigo-800 dark:text-indigo-300 text-sm leading-relaxed mb-4">
                      You spent <span className="font-bold">15% more</span> on dining out this week compared to your average.
                   </p>
                   <button className="text-indigo-600 dark:text-indigo-400 text-xs font-bold uppercase tracking-wider hover:text-indigo-800 flex items-center gap-1">
                      View full analysis <ArrowRight size={14} />
                   </button>
                 </div>
               </div>
            </div>
          </div>
        </div>
       </div>
    </div>
  );
};

export default Reports;
