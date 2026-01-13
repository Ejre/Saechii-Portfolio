import React, { useState, useEffect } from 'react';
import { X, Settings, ArrowUpCircle, ArrowDownCircle, TrendingUp, TrendingDown, Wallet, PieChart, User, Plus, Calendar, Save } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ECashDemo = ({ onClose }) => {

    // Prevent background scrolling
    useEffect(() => {
        // Store original overflow to restore later
        const originalStyle = window.getComputedStyle(document.body).overflow;
        document.body.style.overflow = 'hidden';
        document.documentElement.style.overflow = 'hidden'; // Lock html as well

        return () => {
            document.body.style.overflow = originalStyle;
            document.documentElement.style.overflow = '';
        };
    }, []);

    // Screen State: 'dashboard' | 'add'
    const [screen, setScreen] = useState('dashboard');

    // Data State
    const [transactions, setTransactions] = useState([
        { id: 1, category: 'Makan & Minum', note: 'Nasi Goreng Spesial', amount: 25000, date: '13 Jan', isExpense: true },
        { id: 2, category: 'Gaji Bulanan', note: 'Freelance Project A', amount: 2500000, date: '12 Jan', isExpense: false },
        { id: 3, category: 'Transportasi', note: 'Isi Bensin Pertamax', amount: 35000, date: '11 Jan', isExpense: true },
        { id: 4, category: 'Langganan', note: 'Spotify Premium', amount: 55000, date: '10 Jan', isExpense: true },
        { id: 5, category: 'Belanja', note: 'Indomaret Snacks', amount: 42500, date: '09 Jan', isExpense: true },
        { id: 6, category: 'Kesehatan', note: 'Vitamin C', amount: 150000, date: '08 Jan', isExpense: true },
        { id: 7, category: 'Hobi', note: 'Game Steam', amount: 120000, date: '07 Jan', isExpense: true },
        { id: 8, category: 'Transfer', note: 'Bayar Utang', amount: 50000, date: '06 Jan', isExpense: true },
    ]);

    // Derived State
    const income = transactions.filter(t => !t.isExpense).reduce((acc, curr) => acc + curr.amount, 0);
    const expenses = transactions.filter(t => t.isExpense).reduce((acc, curr) => acc + curr.amount, 0);
    const initialSavings = 500000; // Base savings
    const balance = initialSavings + income - expenses;

    // Progress Logic
    const salary = 5000000; // Mock Target/Salary
    const percentage = salary > 0 ? (expenses / salary) : 0;
    const progressColor = percentage < 0.5 ? '#81C784' : percentage < 0.8 ? '#FFA726' : '#E57373';

    // --- ADD TRANSACTION STATE ---
    const [isExpenseMode, setIsExpenseMode] = useState(true);
    const [amount, setAmount] = useState('');
    const [category, setCategory] = useState('');
    const [note, setNote] = useState('');

    const expenseCategories = ['Makan', 'Transport', 'Belanja', 'Hiburan', 'Tagihan', 'Lainnya'];
    const incomeCategories = ['Gaji', 'Bonus', 'Tunjangan', 'Hadiah', 'Lainnya'];
    const currentCategories = isExpenseMode ? expenseCategories : incomeCategories;

    // Reset form when switching to add screen
    useEffect(() => {
        if (screen === 'add') {
            setCategory(currentCategories[0]);
            setAmount('');
            setNote('');
        }
    }, [screen, isExpenseMode]);


    const handleSave = () => {
        if (!amount || isNaN(parseInt(amount.replaceAll('.', '')))) return;

        const newTx = {
            id: Date.now(),
            category: category,
            note: note || (isExpenseMode ? 'Pengeluaran Baru' : 'Pemasukan Baru'),
            amount: parseInt(amount.replaceAll('.', '')),
            date: 'Just Now',
            isExpense: isExpenseMode
        };

        setTransactions([newTx, ...transactions]);
        setScreen('dashboard');
    };

    const formatCurrencyInput = (value) => {
        // Remove non-numeric
        const number = value.replace(/\D/g, '');
        return new Intl.NumberFormat('id-ID').format(number);
    };

    const formatCurrencyDisplay = (amount) => {
        return new Intl.NumberFormat('id-ID', {
            style: 'currency',
            currency: 'IDR',
            minimumFractionDigits: 0
        }).format(amount);
    };

    // --- RENDERERS ---

    const renderDashboard = () => (
        <div className="flex flex-col h-full bg-[#121212]">
            {/* 1. Header (Fixed) */}
            <div className="px-6 py-4 flex justify-between items-center bg-[#121212] z-20 shrink-0 border-b border-white/5">
                <h1 className="text-2xl font-[900] tracking-tight text-white">Dashboard</h1>
                <div className="flex gap-4">
                    <button className="p-2 text-white hover:text-[#006D5B] transition-colors"><Settings className="w-6 h-6" /></button>
                    <button onClick={onClose} className="p-2 text-gray-400 hover:text-white transition-colors"><X className="w-6 h-6" /></button>
                </div>
            </div>

            {/* 2. Scrollable Body (Flex-1) */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-6 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {/* Overview Card */}
                <div
                    className="rounded-[24px] p-6 relative overflow-hidden shadow-lg border border-white/10 shrink-0"
                    style={{ background: 'linear-gradient(to bottom right, #006D5B, #004D40)' }}
                >
                    <p className="text-white font-semibold text-base mb-2">Sisa Uang Kamu</p>
                    <h2 className="text-4xl font-[800] text-white mb-6 tracking-tight">{formatCurrencyDisplay(balance)}</h2>
                    <div className="flex items-center gap-4">
                        <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                                <ArrowUpCircle className="w-4 h-4 text-[#81C784]" /><span className="text-sm font-semibold text-white/90">Pemasukan</span>
                            </div>
                            <p className="text-lg font-[800] text-white">{formatCurrencyDisplay(income)}</p>
                        </div>
                        <div className="w-[1px] h-10 bg-white/20"></div>
                        <div className="flex-1 flex flex-col items-end">
                            <div className="flex items-center gap-2 mb-1">
                                <ArrowDownCircle className="w-4 h-4 text-[#E57373]" /><span className="text-sm font-semibold text-white/90">Pengeluaran</span>
                            </div>
                            <p className="text-lg font-[800] text-white">{formatCurrencyDisplay(expenses)}</p>
                        </div>
                    </div>
                </div>

                {/* Expense Progress Bar */}
                <div className="bg-[#1E1E1E] rounded-[16px] p-5 border border-white/10 shadow-sm shrink-0">
                    <div className="flex justify-between items-center mb-3">
                        <span className="font-semibold text-white">Status Pengeluaran</span>
                        <span className="font-[800]" style={{ color: progressColor }}>{(percentage * 100).toFixed(1)}%</span>
                    </div>
                    <div className="w-full h-3 bg-gray-800 rounded-full mb-3 overflow-hidden">
                        <div className="h-full rounded-full transition-all duration-1000 ease-out" style={{ width: `${Math.min(percentage * 100, 100)}%`, backgroundColor: progressColor }} />
                    </div>
                    <p className="text-[13px] font-medium text-white">Masih aman bos.</p>
                </div>

                {/* Transaction List */}
                <div className="shrink-0">
                    <div className="flex justify-between items-center mb-3">
                        <h3 className="text-lg font-bold text-white">Transaksi Terakhir</h3>
                        <button className="text-[#006D5B] text-sm font-[800]">Lihat Semua</button>
                    </div>
                    <div className="space-y-3">
                        {transactions.map((tx) => (
                            <div key={tx.id} className="bg-[#1E1E1E] p-4 rounded-[16px] flex items-center justify-between hover:bg-[#2C2C2C] transition-colors cursor-pointer border border-transparent hover:border-white/5">
                                <div className="flex items-center gap-4">
                                    <div className={`p-2.5 rounded-xl ${tx.isExpense ? 'bg-[#006D5B]/10' : 'bg-green-500/10'}`}>
                                        {tx.isExpense ? <ArrowUpCircle className="w-6 h-6 text-[#006D5B]" /> : <ArrowDownCircle className="w-6 h-6 text-[#69F0AE]" />}
                                    </div>
                                    <div>
                                        <h4 className="font-[800] text-base text-white">{tx.category}</h4>
                                        <p className="text-sm font-medium text-gray-400">{tx.note}</p>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <p className={`font-[800] text-sm ${tx.isExpense ? 'text-[#FF8A80]' : 'text-[#69F0AE]'}`}>
                                        {tx.isExpense ? '-' : '+'} {formatCurrencyDisplay(tx.amount)}
                                    </p>
                                    <p className="text-xs font-medium text-white/70 mt-1">{tx.date}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* 3. Footer / NavActions (Fixed at Bottom of Flex Container) */}
            <div className="bg-[#1E1E1E] border-t border-white/5 py-3 px-6 flex justify-between items-center shrink-0">
                <div className="flex flex-col items-center gap-1 text-[#006D5B]">
                    <Wallet className="w-6 h-6 fill-current" />
                    <span className="text-[10px] font-bold">Dashboard</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors cursor-pointer">
                    <PieChart className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Stats</span>
                </div>
                {/* FAB */}
                <button
                    onClick={() => setScreen('add')}
                    className="w-14 h-14 bg-[#006D5B] rounded-full -mt-10 flex items-center justify-center shadow-lg border-[4px] border-[#121212] hover:scale-105 transition-transform cursor-pointer"
                >
                    <Plus className="w-8 h-8 text-white" />
                </button>
                <div className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors cursor-pointer">
                    <TrendingUp className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Planning</span>
                </div>
                <div className="flex flex-col items-center gap-1 text-gray-500 hover:text-white transition-colors cursor-pointer">
                    <User className="w-6 h-6" />
                    <span className="text-[10px] font-medium">Profile</span>
                </div>
            </div>
        </div>
    );

    const renderAddScreen = () => (
        <div className="flex flex-col h-full bg-[#121212]">
            {/* Header */}
            <div className="px-6 py-4 flex items-center gap-4 bg-[#121212] border-b border-white/5 shrink-0">
                <button onClick={() => setScreen('dashboard')} className="text-white hover:text-[#006D5B]"><X className="w-6 h-6" /></button>
                <h2 className="text-xl font-[800] text-white">
                    {isExpenseMode ? "Catat Pengeluaran" : "Catat Pemasukan"}
                </h2>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent">
                {/* Type Toggle */}
                <div className="bg-[#1E1E1E] p-1.5 rounded-2xl flex border border-white/10 shrink-0">
                    <button
                        onClick={() => setIsExpenseMode(true)}
                        className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${isExpenseMode ? 'bg-[#FF5252] text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Pengeluaran
                    </button>
                    <button
                        onClick={() => setIsExpenseMode(false)}
                        className={`flex-1 py-3 rounded-xl text-sm font-bold transition-colors ${!isExpenseMode ? 'bg-[#66BB6A] text-white' : 'text-gray-400 hover:text-white'}`}
                    >
                        Pemasukan
                    </button>
                </div>

                {/* Amount Input */}
                <div className="shrink-0">
                    <label className="text-sm text-white/60 mb-2 block">Nominal (Rp)</label>
                    <div className="flex items-center">
                        <span className={`text-3xl font-[800] mr-2 ${isExpenseMode ? 'text-[#FF5252]' : 'text-[#66BB6A]'}`}>
                            {isExpenseMode ? '- ' : '+ '}
                        </span>
                        <input
                            type="text"
                            className={`bg-transparent text-3xl font-[800] w-full focus:outline-none ${isExpenseMode ? 'text-[#FF5252]' : 'text-[#66BB6A]'}`}
                            placeholder="0"
                            value={amount}
                            onChange={(e) => setAmount(formatCurrencyInput(e.target.value))}
                            autoFocus
                        />
                    </div>
                    <div className="h-[1px] w-full bg-white/10 mt-2"></div>
                </div>

                {/* Category */}
                <div className="shrink-0">
                    <label className="text-sm text-white/60 mb-3 block">Kategori</label>
                    <div className="flex flex-wrap gap-2">
                        {currentCategories.map(cat => (
                            <button
                                key={cat}
                                onClick={() => setCategory(cat)}
                                className={`px-4 py-2 rounded-full text-sm font-semibold border transition-all ${category === cat
                                    ? `border-transparent text-white ${isExpenseMode ? 'bg-[#006D5B]' : 'bg-[#66BB6A]'}`
                                    : 'border-white/20 text-gray-400 hover:border-white/50 hover:text-white'}`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Note */}
                <div className="shrink-0">
                    <label className="text-sm text-white/60 mb-2 block">Catatan (Opsional)</label>
                    <input
                        type="text"
                        value={note}
                        onChange={(e) => setNote(e.target.value)}
                        placeholder="Contoh: Nasi Padang"
                        className="w-full bg-[#1E1E1E] text-white p-4 rounded-xl border border-white/10 focus:border-[#006D5B] focus:outline-none"
                    />
                </div>

                {/* Date (Mock) */}
                <div className="shrink-0">
                    <label className="text-sm text-white/60 mb-2 block">Tanggal</label>
                    <div className="w-full bg-[#1E1E1E] text-white p-4 rounded-xl border border-white/10 flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-gray-400" />
                        <span>Hari ini, 13 Januari 2026</span>
                    </div>
                </div>
            </div>

            {/* Footer / Submit Button */}
            <div className="p-6 bg-[#121212] border-t border-white/5 shrink-0 z-10">
                <button
                    onClick={handleSave}
                    className="w-full py-4 bg-[#006D5B] text-white rounded-xl font-[800] text-lg hover:bg-[#004D40] transition-colors shadow-lg flex items-center justify-center gap-2"
                >
                    <Save className="w-5 h-5" />
                    Simpan {isExpenseMode ? 'Pengeluaran' : 'Pemasukan'}
                </button>
            </div>
        </div>
    );

    return (
        <div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm font-sans overscroll-contain"
            data-lenis-prevent // explicitly tell Lenis to ignore wheel events here
        >
            <style jsx global>{`
                .no-scrollbar::-webkit-scrollbar {
                    display: none;
                }
                .no-scrollbar {
                    -ms-overflow-style: none;
                    scrollbar-width: none;
                }
                .scrollbar-thin::-webkit-scrollbar {
                    width: 8px;
                }
                .scrollbar-thin::-webkit-scrollbar-track {
                    background: transparent;
                }
                .scrollbar-thin::-webkit-scrollbar-thumb {
                    background-color: #4B5563; /* gray-700 */
                    border-radius: 20px;
                    border: 2px solid transparent;
                    background-clip: content-box;
                }
            `}</style>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-[400px] h-[90vh] max-h-[850px] bg-[#121212] rounded-[2.5rem] overflow-hidden shadow-[0_0_50px_rgba(0,109,91,0.2)] flex flex-col text-white my-auto"
                onClick={(e) => e.stopPropagation()} // Prevent clicks passing through
            >
                {/* Status Bar */}
                <div className="h-8 px-6 flex items-center justify-between text-[11px] font-bold text-gray-400 bg-[#121212] shrink-0 border-b border-white/5">
                    <span>9:41</span>
                    <div className="flex gap-1.5"><span>5G</span><span>100%</span></div>
                </div>

                {/* Main Content Area */}
                <div className="flex-1 overflow-hidden">
                    <AnimatePresence mode="wait">
                        {screen === 'dashboard' ? (
                            <motion.div
                                key="dashboard"
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: -20 }}
                                className="h-full"
                            >
                                {renderDashboard()}
                            </motion.div>
                        ) : (
                            <motion.div
                                key="add"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, x: 20 }}
                                className="h-full"
                            >
                                {renderAddScreen()}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </motion.div>
        </div>
    );
};

export default ECashDemo;
