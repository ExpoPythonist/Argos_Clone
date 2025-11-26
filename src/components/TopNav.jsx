import {Info, Car, RotateCcw, Store} from 'lucide-react';

export function TopNav() {
  return (
   <div className="bg-gray-100 border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-2 flex justify-end items-center gap-6 text-sm">
          <button className="flex items-center gap-1 hover:text-red-600 border-r border-gray-400 pr-4">
            <Car size={20} />
            Track Order
          </button>
          <button className="flex items-center gap-1 hover:text-red-600 border-r border-gray-400 pr-4">
            <RotateCcw size={18} />
            Returns
          </button>
          <button className="flex items-center gap-1 hover:text-red-600 border-r border-gray-400 pr-4">
            <Store size={16} />
            Stores
          </button>
          <button className="flex items-center gap-1 hover:text-red-600">
            <Info size={16} />
            Help
          </button>
        </div>
      </div>
  );
}