
import React from 'react';

const ProductCard = ({ product, onInvest }) => {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-semibold text-gray-800 mb-4">
            {product.name}
          </h3>
          
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600">Each Price</span>
              <span className="font-semibold">
                ₹ {product.price?.toFixed(2) || '0.00'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Duration</span>
              <span className="font-semibold">
                {product.duration || 0} Days
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Daily Earnings</span>
              <span className="font-semibold">
                ₹ {product.dailyProfit?.toFixed(2) || '0.00'}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600">Total Return</span>
              <span className="font-semibold">
                ₹ {product.totalReturn?.toFixed(2) || '0.00'}
              </span>
            </div>
          </div>

          <button
            className="w-full mt-6 bg-red-600 text-white py-3 rounded-full font-semibold hover:bg-red-700 transition-colors"
            onClick={onInvest}
          >
            Invest Now
          </button>
        </div>

        <div className="ml-4">
          <div className="w-20 h-20 bg-gradient-to-br from-purple-600 to-purple-800 rounded-lg flex items-center justify-center">
            <div className="w-16 h-12 bg-yellow-400 rounded-sm flex items-center justify-center">
              <span className="text-purple-800 text-xs font-bold transform -rotate-12">
                MIX
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;
