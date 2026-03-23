/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  TrendingUp, 
  TrendingDown, 
  Search, 
  Bell, 
  Wallet, 
  PieChart, 
  ArrowUpRight, 
  ArrowDownLeft,
  LayoutGrid,
  User,
  ChevronRight,
  Menu
} from 'lucide-react';
import { MOCK_STOCKS, Stock } from './types';

const Sparkline = ({ data, color }: { data: number[], color: string }) => {
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min;
  const width = 80;
  const height = 30;
  const points = data.map((d, i) => ({
    x: (i / (data.length - 1)) * width,
    y: height - ((d - min) / range) * height
  }));

  const pathData = `M ${points[0].x} ${points[0].y} ${points.slice(1).map(p => `L ${p.x} ${p.y}`).join(' ')}`;

  return (
    <svg width={width} height={height} className="overflow-visible">
      <path
        d={pathData}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};

const StockCard: React.FC<{ stock: Stock }> = ({ stock }) => {
  const isPositive = stock.change >= 0;
  const color = isPositive ? 'var(--color-primary)' : 'var(--color-tertiary)';

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02 }}
      className="bg-surface-high p-6 rounded-xl flex items-center justify-between group cursor-pointer"
    >
      <div className="flex flex-col gap-1">
        <span className="text-xs font-medium text-on-surface/50 tracking-wider font-sans uppercase">
          {stock.sector}
        </span>
        <h3 className="text-xl font-bold font-display text-on-surface tracking-tight">
          {stock.symbol}
        </h3>
        <span className="text-sm text-on-surface/70 truncate max-w-[120px]">
          {stock.name}
        </span>
      </div>

      <div className="hidden md:block px-4">
        <Sparkline data={stock.sparkline} color={color} />
      </div>

      <div className="flex flex-col items-end gap-1">
        <span className="text-lg font-bold font-display">
          ₹{stock.price.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
        </span>
        <div className={`flex items-center gap-1 text-sm font-medium ${isPositive ? 'text-primary' : 'text-tertiary'}`}>
          {isPositive ? <TrendingUp size={14} /> : <TrendingDown size={14} />}
          <span>{isPositive ? '+' : ''}{stock.changePercent}%</span>
        </div>
      </div>
    </motion.div>
  );
};

const BottomNav = () => {
  const [active, setActive] = useState('home');

  const navItems = [
    { id: 'home', icon: LayoutGrid, label: 'Vault' },
    { id: 'portfolio', icon: PieChart, label: 'Assets' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
    { id: 'profile', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 w-[90%] max-w-md glass rounded-full px-6 py-4 flex items-center justify-between z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActive(item.id)}
          className="relative flex flex-col items-center gap-1 group"
        >
          <item.icon 
            size={24} 
            className={`transition-colors duration-300 ${active === item.id ? 'text-primary' : 'text-on-surface/40 group-hover:text-on-surface/70'}`} 
          />
          {active === item.id && (
            <motion.div 
              layoutId="nav-indicator"
              className="absolute -bottom-1 w-1 h-1 rounded-full bg-primary"
            />
          )}
        </button>
      ))}
    </div>
  );
};

export default function App() {
  return (
    <div className="min-h-screen pb-32">
      {/* Header Section */}
      <header className="px-6 pt-12 pb-8 md:px-12 lg:px-24">
        <div className="flex items-center justify-between mb-12">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center text-on-primary">
              <Menu size={20} />
            </div>
            <span className="font-display font-extrabold text-xl tracking-tighter">SOVEREIGN</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="p-2 text-on-surface/60 hover:text-on-surface transition-colors">
              <Search size={24} />
            </button>
            <button className="p-2 text-on-surface/60 hover:text-on-surface transition-colors relative">
              <Bell size={24} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-secondary rounded-full border-2 border-surface" />
            </button>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <span className="text-xs font-semibold text-on-surface/40 uppercase tracking-[0.2em] mb-2 block">
              Total Portfolio Value
            </span>
            <h1 className="text-5xl md:text-7xl font-display font-extrabold tracking-tighter text-on-surface">
              ₹12,45,890<span className="text-on-surface/30">.00</span>
            </h1>
            <div className="flex items-center gap-3 mt-4">
              <div className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-bold flex items-center gap-1">
                <ArrowUpRight size={14} />
                +14.2%
              </div>
              <span className="text-on-surface/40 text-sm font-medium">vs last month</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button className="flex-1 md:flex-none px-8 py-4 rounded-lg gradient-primary text-on-primary font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
              <ArrowUpRight size={20} />
              Buy Assets
            </button>
            <button className="flex-1 md:flex-none px-8 py-4 rounded-lg bg-surface-high text-on-surface font-bold flex items-center justify-center gap-2 hover:bg-surface-highest transition-colors">
              <ArrowDownLeft size={20} />
              Withdraw
            </button>
          </div>
        </div>
      </header>

      {/* Market Stats Grid */}
      <section className="px-6 md:px-12 lg:px-24 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-surface-low p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-secondary/10 text-secondary">
                <TrendingUp size={24} />
              </div>
              <span className="text-primary font-bold text-sm">+2.4%</span>
            </div>
            <h4 className="text-on-surface/40 text-xs font-bold uppercase tracking-widest mb-1">NIFTY 50</h4>
            <p className="text-2xl font-display font-bold">22,453.20</p>
          </div>
          
          <div className="bg-surface-low p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-primary/10 text-primary">
                <TrendingUp size={24} />
              </div>
              <span className="text-primary font-bold text-sm">+1.8%</span>
            </div>
            <h4 className="text-on-surface/40 text-xs font-bold uppercase tracking-widest mb-1">SENSEX</h4>
            <p className="text-2xl font-display font-bold">73,903.15</p>
          </div>

          <div className="bg-surface-low p-8 rounded-xl">
            <div className="flex items-center justify-between mb-6">
              <div className="p-3 rounded-lg bg-tertiary/10 text-tertiary">
                <TrendingDown size={24} />
              </div>
              <span className="text-tertiary font-bold text-sm">-0.4%</span>
            </div>
            <h4 className="text-on-surface/40 text-xs font-bold uppercase tracking-widest mb-1">GOLD</h4>
            <p className="text-2xl font-display font-bold">65,240.00</p>
          </div>
        </div>
      </section>

      {/* Watchlist Section */}
      <section className="px-6 md:px-12 lg:px-24">
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-display font-bold tracking-tight">Market Watchlist</h2>
          <button className="text-primary text-sm font-bold flex items-center gap-1 hover:gap-2 transition-all">
            View All <ChevronRight size={16} />
          </button>
        </div>

        <div className="grid grid-cols-1 gap-4">
          {MOCK_STOCKS.map((stock) => (
            <StockCard key={stock.symbol} stock={stock} />
          ))}
        </div>
      </section>

      {/* Premium Banner */}
      <section className="px-6 md:px-12 lg:px-24 mt-16">
        <div className="relative overflow-hidden bg-surface-high p-8 md:p-12 rounded-xl">
          <div className="relative z-10 max-w-md">
            <span className="text-secondary font-bold text-xs uppercase tracking-[0.3em] mb-4 block">
              Exclusive Access
            </span>
            <h2 className="text-3xl font-display font-extrabold mb-4 leading-tight">
              Unlock Institutional Grade Insights
            </h2>
            <p className="text-on-surface/60 mb-8">
              Get real-time alerts, advanced analytics, and zero-commission trading with Sovereign Gold.
            </p>
            <button className="px-8 py-3 rounded-lg bg-secondary text-surface font-bold hover:bg-secondary/90 transition-colors">
              Upgrade to Gold
            </button>
          </div>
          
          {/* Decorative background elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-secondary/5 blur-[100px] -mr-32 -mt-32" />
          <div className="absolute bottom-0 right-0 p-12 opacity-10 hidden md:block">
            <PieChart size={200} className="text-secondary" />
          </div>
        </div>
      </section>

      <BottomNav />
    </div>
  );
}
