
"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// Sample product data with pricing across platforms
const productData = {
  "WaterBottle": {
    Amazon: [250, 280, 265],
    Flipkart: [240, 270, 255],
    Meesho: [230, 260, 245]
  },
  "Toothbrush": {
    Amazon: [60, 80, 70],
    Flipkart: [55, 75, 65],
    Meesho: [50, 70, 60]
  },
  "Airpods": {
    Amazon: [5000, 5200, 5100],
    Flipkart: [4900, 5100, 5000],
    Meesho: [4800, 5000, 4900]
  },
  "Handbag": {
    Amazon: [1200, 1400, 1300],
    Flipkart: [1100, 1300, 1200],
    Meesho: [1000, 1200, 1100]
  },
  "Watch": {
    Amazon: [900, 1200, 1050],
    Flipkart: [850, 1100, 975],
    Meesho: [800, 1000, 900]
  }
};

const platformConfig = [
  { platform: "Amazon", color: "from-orange-500 to-yellow-500", icon: "🛒" },
  { platform: "Flipkart", color: "from-blue-500 to-indigo-500", icon: "🛍️" },
  { platform: "Meesho", color: "from-pink-500 to-rose-500", icon: "💝" },
];

export default function Dashboard() {
  const [globalProfit, setGlobalProfit] = useState("");
  const [selectedProduct, setSelectedProduct] = useState("");
  const router = useRouter();

  const handleLogout = () => {
    // Clear any stored user data if needed
    localStorage.removeItem('userToken'); // Uncomment if you store tokens
    router.push('/');
  };

  const calculateSellingPrice = (avg, profit) => {
    const p = parseFloat(profit);
    if (!p || isNaN(p)) return "-";
    return (avg * (1 + p / 100)).toFixed(2);
  };

  const getCurrentPriceData = () => {
    if (!selectedProduct || !productData[selectedProduct]) {
      return [];
    }
    
    return platformConfig.map(config => ({
      ...config,
      prices: productData[selectedProduct][config.platform] || []
    })).filter(item => item.prices.length > 0);
  };

  const getTotalStats = () => {
    const currentData = getCurrentPriceData();
    if (currentData.length === 0) {
      return { totalMin: 0, totalMax: 0, totalAvg: 0 };
    }
    
    const allPrices = currentData.flatMap(item => item.prices);
    const totalMin = Math.min(...allPrices);
    const totalMax = Math.max(...allPrices);
    const totalAvg = (allPrices.reduce((a, b) => a + b, 0) / allPrices.length).toFixed(2);
    return { totalMin, totalMax, totalAvg };
  };

  const { totalMin, totalMax, totalAvg } = getTotalStats();
  const currentPriceData = getCurrentPriceData();

  return (
    <div className="min-h-screen bg-white px-4 py-8 relative overflow-hidden">
      {/* Animated Background Elements - matching login style */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl animate-pulse animation-delay-2000"></div>
        <div className="absolute top-3/4 left-3/4 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl animate-pulse animation-delay-4000"></div>
      </div>

      {/* Grid Pattern Overlay - matching login style */}
      <div className="absolute inset-0 grid-pattern opacity-10"></div>

      {/* Add CSS for grid pattern and animations */}
      <style jsx>{`
        .grid-pattern {
          background-image: radial-gradient(circle, rgba(0, 0, 0, 0.02) 1px, transparent 1px);
          background-size: 60px 60px;
        }
        
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>

      <div className="relative max-w-7xl mx-auto z-10">
        {/* Header Section with Logout Button */}
        <div className="text-center mb-12 relative">
          {/* Logout Button */}
          <div className="absolute top-0 right-0">
            <button
              onClick={handleLogout}
              className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-red-500 to-pink-600 text-white font-semibold rounded-xl hover:from-red-600 hover:to-pink-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
              <span>Logout</span>
            </button>
          </div>
          
          <div className="mx-auto w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mb-6">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold bg-gradient-to-r from-gray-800 via-cyan-600 to-purple-600 bg-clip-text text-transparent mb-4">
            Price Analytics Dashboard
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Monitor pricing across platforms and calculate optimal selling prices with profit margins
          </p>
        </div>

        {/* Product Selection */}
        <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div className="flex items-center space-x-4">
              <label className="text-lg font-semibold text-gray-700 whitespace-nowrap">
                Select Product:
              </label>
              <div className="relative">
                <select
                  className="w-64 px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white font-medium text-lg appearance-none"
                  value={selectedProduct}
                  onChange={(e) => setSelectedProduct(e.target.value)}
                >
                  <option value="">Choose a product...</option>
                  {Object.keys(productData).map(product => (
                    <option key={product} value={product}>{product}</option>
                  ))}
                </select>
                <svg className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </div>
            </div>
            
            {/* Global Profit Input */}
            <div className="flex items-center space-x-4">
              <label className="text-lg font-semibold text-gray-700 whitespace-nowrap">
                Profit Margin:
              </label>
              <div className="relative">
                <input
                  type="number"
                  className="w-32 px-4 py-3 text-black pr-8 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 bg-gray-50 focus:bg-white text-center font-medium text-lg"
                  placeholder="0"
                  value={globalProfit}
                  onChange={(e) => setGlobalProfit(e.target.value)}
                />
                <span className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm font-medium pointer-events-none">%</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
        {selectedProduct && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Lowest Price</p>
                  <p className="text-3xl font-bold text-green-600">₹{totalMin.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Highest Price</p>
                  <p className="text-3xl font-bold text-red-600">₹{totalMax.toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 17h8m0 0V9m0 8l-8-8-4 4-6-6" />
                  </svg>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-xl">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-gray-600">Average Price</p>
                  <p className="text-3xl font-bold text-blue-600">₹{parseFloat(totalAvg).toLocaleString()}</p>
                </div>
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 7h6m0 10v-3m-3 3h.01M9 17h.01M9 14h.01M12 14h.01M15 11h.01M12 11h.01M9 11h.01M7 21h10a2 2 0 002-2V5a2 2 0 00-2-2H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Main Table Card */}
        {selectedProduct ? (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">Platform Pricing Analysis - {selectedProduct}</h2>
              <p className="text-gray-600 mt-1">Compare prices and calculate selling prices with custom profit margins</p>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="bg-gradient-to-r from-gray-50 to-gray-100">
                    <th className="px-6 py-4 text-left text-sm font-semibold text-gray-900 uppercase tracking-wider">Platform</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">Min Price</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">Max Price</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">Avg Price</th>
                    <th className="px-6 py-4 text-center text-sm font-semibold text-gray-900 uppercase tracking-wider">Procurement Cost</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {currentPriceData.map((row, index) => {
                    const min = Math.min(...row.prices);
                    const max = Math.max(...row.prices);
                    const avg = (
                      row.prices.reduce((a, b) => a + b, 0) / row.prices.length
                    ).toFixed(2);
                    const price = calculateSellingPrice(avg, globalProfit);

                    return (
                      <tr key={row.platform} className="hover:bg-gray-50 transition-colors duration-200">
                        <td className="px-6 py-6">
                          <div className="flex items-center space-x-4">
                            <div className={`w-12 h-12 bg-gradient-to-r ${row.color} rounded-xl flex items-center justify-center text-white text-xl font-bold shadow-lg`}>
                              {row.icon}
                            </div>
                            <div>
                              <div className="text-lg font-semibold text-gray-900">{row.platform}</div>
                              <div className="text-sm text-gray-500">E-commerce Platform</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800">
                            ₹{min.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-red-100 text-red-800">
                            ₹{max.toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                            ₹{parseFloat(avg).toLocaleString()}
                          </span>
                        </td>
                        <td className="px-6 py-6 text-center">
                          <div className="text-lg font-bold text-gray-900">
                            {price !== "-" ? (
                              <span className="inline-flex items-center px-4 py-2 rounded-xl text-lg font-bold bg-gradient-to-r from-green-500 to-emerald-600 text-white shadow-lg">
                                ₹{parseFloat(price).toLocaleString()}
                              </span>
                            ) : (
                              <span className="text-gray-400">-</span>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="bg-white border border-gray-200 rounded-2xl shadow-xl p-12 text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Select a Product</h3>
            <p className="text-gray-600 text-lg">Choose a product from the dropdown above to view pricing analysis across platforms</p>
          </div>
        )}

      </div>
    </div>
  );
}
