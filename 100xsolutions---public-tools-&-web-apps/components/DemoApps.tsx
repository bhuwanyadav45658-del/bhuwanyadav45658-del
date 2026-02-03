import React, { useState } from 'react';
import { ShoppingCart, Search, Menu, Star, Heart, Activity, Users, DollarSign } from 'lucide-react';

// --- Mock E-Commerce App ---
export const ECommerceDemo = () => {
  const [cart, setCart] = useState(0);
  const products = [
    { id: 1, name: 'Neon Sneakers', price: 120, img: 'https://picsum.photos/400/400?random=1' },
    { id: 2, name: 'Cyberpunk Hoodie', price: 85, img: 'https://picsum.photos/400/400?random=2' },
    { id: 3, name: 'Tech Visor', price: 45, img: 'https://picsum.photos/400/400?random=3' },
    { id: 4, name: 'Data Glove', price: 150, img: 'https://picsum.photos/400/400?random=4' },
  ];

  return (
    <div className="font-sans text-slate-800 bg-gray-50 min-h-full">
      <nav className="bg-white p-4 shadow-sm flex justify-between items-center sticky top-0 z-10">
        <div className="font-bold text-xl text-indigo-600">ShopFuture</div>
        <div className="flex gap-4 items-center">
          <Search className="w-5 h-5 text-gray-500" />
          <div className="relative">
            <ShoppingCart className="w-5 h-5 text-gray-500" />
            {cart > 0 && <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">{cart}</span>}
          </div>
        </div>
      </nav>
      
      <div className="bg-indigo-600 text-white p-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Summer Collection 2077</h1>
        <p className="mb-6">Upgrade your style with cyber-enhanced wearables.</p>
        <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition">Shop Now</button>
      </div>

      <div className="p-8 max-w-6xl mx-auto">
        <h2 className="text-2xl font-bold mb-6">Trending Now</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-white rounded-xl shadow-sm hover:shadow-md transition overflow-hidden group">
              <div className="h-48 overflow-hidden">
                <img src={p.img} alt={p.name} className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
              </div>
              <div className="p-4">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="font-semibold">{p.name}</h3>
                  <span className="text-indigo-600 font-bold">${p.price}</span>
                </div>
                <div className="flex items-center gap-1 text-yellow-400 text-sm mb-4">
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <Star size={14} fill="currentColor" />
                  <span className="text-gray-400 ml-1">(42)</span>
                </div>
                <button 
                  onClick={() => setCart(c => c + 1)}
                  className="w-full bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition text-sm">
                  Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

// --- Mock Dashboard App (Custom Web App) ---
export const DashboardDemo = () => {
  return (
    <div className="flex h-full bg-slate-100 text-slate-800">
      <aside className="w-64 bg-slate-900 text-slate-300 hidden md:flex flex-col">
        <div className="p-4 text-white font-bold text-xl flex items-center gap-2">
          <Activity className="text-blue-500" />
          <span>AnalyticsPro</span>
        </div>
        <nav className="flex-1 p-4 space-y-2">
          <div className="p-2 bg-slate-800 text-white rounded cursor-pointer">Dashboard</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer transition">Users</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer transition">Revenue</div>
          <div className="p-2 hover:bg-slate-800 rounded cursor-pointer transition">Settings</div>
        </nav>
      </aside>
      
      <main className="flex-1 p-8 overflow-y-auto">
        <header className="flex justify-between items-center mb-8">
          <h1 className="text-2xl font-bold">Overview</h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-slate-500">Last updated: Just now</span>
            <div className="w-8 h-8 rounded-full bg-blue-500"></div>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
            <div className="flex justify-between items-start mb-4">
              <div className="bg-blue-100 p-2 rounded-lg"><Users className="text-blue-600" /></div>
              <span className="text-green-500 text-sm font-semibold">+12%</span>
            </div>
            <div className="text-3xl font-bold mb-1">24.5k</div>
            <div className="text-slate-500 text-sm">Active Users</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start mb-4">
              <div className="bg-green-100 p-2 rounded-lg"><DollarSign className="text-green-600" /></div>
              <span className="text-green-500 text-sm font-semibold">+8%</span>
            </div>
            <div className="text-3xl font-bold mb-1">$89,400</div>
            <div className="text-slate-500 text-sm">Total Revenue</div>
          </div>
          <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
             <div className="flex justify-between items-start mb-4">
              <div className="bg-purple-100 p-2 rounded-lg"><Activity className="text-purple-600" /></div>
              <span className="text-red-500 text-sm font-semibold">-2%</span>
            </div>
            <div className="text-3xl font-bold mb-1">1.2s</div>
            <div className="text-slate-500 text-sm">Avg. Response Time</div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200 h-64 flex items-center justify-center text-slate-400">
          [Interactive Chart Component Placeholder]
        </div>
      </main>
    </div>
  );
};
