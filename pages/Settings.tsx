import React from 'react';
import { Camera } from 'lucide-react';

const Settings: React.FC = () => {
  return (
    <div className="flex-1 flex flex-col h-full bg-background-light dark:bg-background-dark overflow-y-auto p-4 md:p-8">
      <div className="max-w-4xl mx-auto w-full">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white mb-2">Account Settings</h1>
          <p className="text-slate-500 dark:text-slate-400 text-lg">Manage your personal information, currency preferences, and security.</p>
        </div>

        {/* Profile Card */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden mb-8">
          <div className="p-6 sm:p-8 flex flex-col md:flex-row gap-6 items-start md:items-center">
            <div className="relative group">
              <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full bg-cover bg-center border-4 border-slate-50 dark:border-slate-800" style={{ backgroundImage: 'url("https://lh3.googleusercontent.com/aida-public/AB6AXuBUnG2z4Mb5AaVCunXAk1-NxHDK_dSH-9DqA_hGba1B4zH5sDeIfDzMkz6oPEDSUrb3Pptm6vqsgl8SeNZ6q8jZKJhGY4ciTY23L0CDz0YVlLLkJPGvjVNnjv_yYmCZwD43m7U6Bmphvksu6yunw5mXLRAO0sO4wGaN4KGWGyaOqnB0oW0_PRkaem807-CqFjPNVS-InNy9CJDJJK5RhX1DUVoNc8jXWBTFAf-k6RyHoZ2zupUOX6y0KwJ9ttH5MDNOzL_jNVUZlDws")'}}></div>
              <button className="absolute bottom-0 right-0 p-2 bg-primary text-white rounded-full shadow-lg hover:bg-blue-600 transition-colors">
                <Camera size={18} />
              </button>
            </div>
            <div className="flex-1">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-1">John Doe</h2>
              <p className="text-slate-500 dark:text-slate-400 mb-4">john.doe@example.com</p>
              <div className="flex gap-3 flex-wrap">
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-green-100 text-green-700">
                  Pro Member
                </span>
                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-slate-100 text-slate-600">
                  United States
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Personal Info */}
        <div className="bg-white dark:bg-slate-900 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 overflow-hidden mb-8">
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-800">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Personal Information</h3>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">First Name</label>
              <input type="text" defaultValue="John" className="block w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white h-11 px-3 border" />
            </div>
            <div className="space-y-1.5">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Last Name</label>
              <input type="text" defaultValue="Doe" className="block w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white h-11 px-3 border" />
            </div>
            <div className="space-y-1.5 md:col-span-2">
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">Email Address</label>
              <input type="email" defaultValue="john.doe@example.com" className="block w-full rounded-lg border-gray-300 dark:border-gray-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white h-11 px-3 border" />
            </div>
          </div>
          <div className="bg-slate-50 dark:bg-slate-800/50 px-6 py-4 flex justify-end gap-3">
             <button className="px-4 py-2 text-sm font-semibold text-slate-700 dark:text-slate-300">Cancel</button>
             <button className="px-4 py-2 bg-primary text-white rounded-lg text-sm font-bold">Save Changes</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Settings;
