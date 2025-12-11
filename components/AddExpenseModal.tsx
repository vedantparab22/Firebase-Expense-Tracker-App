import React, { useState, useRef, ChangeEvent } from 'react';
import { X, Upload, Calendar, DollarSign, ChevronDown, Loader2, Sparkles } from 'lucide-react';
import { parseReceiptImage } from '../services/geminiService';
import { Transaction } from '../types';

interface AddExpenseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddTransaction: (transaction: Transaction) => void;
}

const AddExpenseModal: React.FC<AddExpenseModalProps> = ({ isOpen, onClose, onAddTransaction }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [formData, setFormData] = useState({
    amount: '',
    merchant: '',
    category: '',
    date: new Date().toISOString().split('T')[0],
    notes: ''
  });
  const fileInputRef = useRef<HTMLInputElement>(null);

  if (!isOpen) return null;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsAnalyzing(true);
    try {
      const reader = new FileReader();
      reader.onloadend = async () => {
        const base64String = reader.result as string;
        // Remove data URL prefix for API
        const base64Data = base64String.split(',')[1];
        
        const data = await parseReceiptImage(base64Data);
        
        if (data) {
          setFormData(prev => ({
            ...prev,
            amount: data.amount?.toString() || prev.amount,
            merchant: data.merchant || prev.merchant,
            category: data.category || prev.category,
            date: data.date || prev.date,
            notes: data.description || prev.notes
          }));
        }
        setIsAnalyzing(false);
      };
      reader.readAsDataURL(file);
    } catch (error) {
      console.error("Failed to analyze receipt", error);
      setIsAnalyzing(false);
      alert("Failed to analyze receipt. Please verify your API key.");
    }
  };

  const handleSubmit = () => {
    const newTransaction: Transaction = {
      id: Math.random().toString(36).substr(2, 9),
      merchant: formData.merchant || 'Unknown Merchant',
      amount: parseFloat(formData.amount) || 0,
      date: formData.date,
      category: formData.category || 'Other',
      type: 'expense',
      description: formData.notes
    };
    onAddTransaction(newTransaction);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="w-full max-w-[720px] bg-white dark:bg-[#1e2330] rounded-xl shadow-2xl border border-gray-200 dark:border-[#343b4c] overflow-hidden flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-100 dark:border-[#2d3748] flex justify-between items-start shrink-0">
          <div className="flex flex-col gap-1">
            <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white">Add New Expense</h1>
            <p className="text-slate-500 dark:text-[#94a3b8] text-sm">Enter the details for your new transaction.</p>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors">
            <X size={24} />
          </button>
        </div>

        {/* Form Content */}
        <div className="px-8 py-6 flex flex-col gap-6 overflow-y-auto">
          {/* Amount Section */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Amount</label>
            <div className="relative flex w-full items-center rounded-lg group">
              <div className="absolute left-4 flex items-center justify-center text-slate-400">
                <DollarSign size={28} />
              </div>
              <input
                name="amount"
                value={formData.amount}
                onChange={handleInputChange}
                autoFocus
                className="flex w-full min-w-0 flex-1 rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/50 border border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] focus:border-primary h-20 placeholder:text-slate-400 pl-12 pr-4 text-4xl font-semibold tracking-tight"
                placeholder="0.00"
                type="number"
              />
            </div>
          </div>

          {/* Merchant Field */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Merchant / Description</label>
            <input
              name="merchant"
              value={formData.merchant}
              onChange={handleInputChange}
              className="flex w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 border border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] focus:border-primary h-12 px-4 text-base transition-all"
              placeholder="e.g. Starbucks, Uber, Utility Bill"
              type="text"
            />
          </div>

          {/* Row: Category & Date */}
          <div className="flex flex-col md:flex-row gap-4">
            {/* Category Select */}
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Category</label>
              <div className="relative">
                <select
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                  className="flex w-full appearance-none rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 border border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] focus:border-primary h-12 px-4 text-base cursor-pointer"
                >
                  <option value="" disabled>Select a category</option>
                  <option value="Food & Dining">🍔 Food & Dining</option>
                  <option value="Transport">🚗 Transport</option>
                  <option value="Utilities">⚡ Utilities</option>
                  <option value="Entertainment">🎬 Entertainment</option>
                  <option value="Shopping">🛍️ Shopping</option>
                  <option value="Other">📝 Other</option>
                </select>
                <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-slate-400">
                  <ChevronDown size={20} />
                </div>
              </div>
            </div>

            {/* Date Input */}
            <div className="flex-1 flex flex-col gap-2">
              <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Date</label>
              <div className="relative flex w-full items-center rounded-lg">
                <input
                  name="date"
                  value={formData.date}
                  onChange={handleInputChange}
                  className="flex w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 border border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] focus:border-primary h-12 px-4 text-base transition-all"
                  type="date"
                />
                <div className="pointer-events-none absolute right-4 flex items-center justify-center text-slate-400">
                  <Calendar size={20} />
                </div>
              </div>
            </div>
          </div>

          {/* Notes Field */}
          <div className="flex flex-col gap-2">
            <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Notes (Optional)</label>
            <textarea
              name="notes"
              value={formData.notes}
              onChange={handleInputChange}
              className="flex w-full rounded-lg text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary/20 border border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] focus:border-primary h-24 p-4 text-base resize-none transition-all"
              placeholder="Add details about this expense..."
            ></textarea>
          </div>

          {/* Attachment Upload (Drag & Drop area) */}
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center">
              <label className="text-slate-900 dark:text-[#e2e8f0] text-sm font-medium leading-normal">Receipt</label>
              {isAnalyzing && <span className="text-xs text-primary flex items-center gap-1 animate-pulse"><Sparkles size={12}/> AI analyzing receipt...</span>}
            </div>
            <div 
              onClick={() => fileInputRef.current?.click()}
              className={`border-2 border-dashed ${isAnalyzing ? 'border-primary bg-primary/5' : 'border-gray-200 dark:border-[#343b4c] bg-gray-50 dark:bg-[#111621] hover:border-primary/50 hover:bg-[#eff4ff] dark:hover:bg-[#1e2330]'} rounded-lg p-6 flex flex-col items-center justify-center text-center cursor-pointer transition-colors group relative`}
            >
              {isAnalyzing ? (
                <Loader2 className="animate-spin text-primary mb-2" size={32} />
              ) : (
                <div className="h-10 w-10 bg-white dark:bg-[#2d3748] rounded-full flex items-center justify-center mb-2 shadow-sm border border-gray-200 dark:border-[#4a5568] group-hover:scale-110 transition-transform">
                  <Upload className="text-primary" size={20} />
                </div>
              )}
              <p className="text-sm font-medium text-slate-900 dark:text-[#e2e8f0]">
                {isAnalyzing ? 'Extracting data from receipt...' : 'Click to upload or drag and drop'}
              </p>
              <p className="text-xs text-slate-400 mt-1">SVG, PNG, JPG or PDF (max. 5MB)</p>
              <input 
                type="file" 
                ref={fileInputRef} 
                className="hidden" 
                accept="image/*"
                onChange={handleFileChange}
              />
            </div>
          </div>
        </div>

        {/* Footer Action Bar */}
        <div className="px-8 py-5 bg-gray-50 dark:bg-[#1a1f2b] border-t border-gray-100 dark:border-[#2d3748] flex flex-col sm:flex-row justify-between items-center gap-4 shrink-0">
          <button onClick={onClose} className="text-slate-500 hover:text-slate-900 dark:text-[#94a3b8] dark:hover:text-white font-medium text-sm transition-colors">
            Cancel
          </button>
          <div className="flex gap-3 w-full sm:w-auto">
            <button className="flex-1 sm:flex-none h-10 px-6 py-2 bg-primary text-white font-medium text-sm rounded-lg hover:bg-blue-600 focus:ring-4 focus:ring-primary/30 transition-all flex items-center justify-center shadow-sm" onClick={handleSubmit}>
              Save Expense
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AddExpenseModal;
