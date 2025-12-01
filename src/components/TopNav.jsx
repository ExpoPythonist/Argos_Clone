import {Info, Car, RotateCcw, Store} from 'lucide-react';

export function TopNav() {
  return (
   <div className="bg-gray-100 border-b border-gray-300">
        <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4 xs:py-1 sm:py-1.5 md:py-2 flex justify-end items-center xs:gap-2 sm:gap-4 md:gap-6 xs:text-xs sm:text-xs md:text-sm">
          <button className="xs:flex hidden sm:flex items-center xs:gap-0.5 sm:gap-1 md:gap-1 hover:text-red-600 border-r border-gray-400 xs:pr-2 sm:pr-3 md:pr-4">
            <Car className="xs:hidden sm:inline" size={20} />
            <span className="xs:text-[10px] sm:text-xs md:text-sm">Track Order</span>
          </button>
          <button className="xs:flex hidden sm:flex items-center xs:gap-0.5 sm:gap-1 md:gap-1 hover:text-red-600 border-r border-gray-400 xs:pr-2 sm:pr-3 md:pr-4">
            <RotateCcw className="xs:hidden sm:inline" size={18} />
            <span className="xs:text-[10px] sm:text-xs md:text-sm">Returns</span>
          </button>
          <button className="flex items-center xs:gap-0.5 sm:gap-1 md:gap-1 hover:text-red-600 border-r border-gray-400 xs:pr-2 sm:pr-3 md:pr-4">
            <Store className="xs:hidden sm:inline" size={16} />
            <span className="xs:text-[10px] sm:text-xs md:text-sm">Stores</span>
          </button>
          <button className="flex items-center xs:gap-0.5 sm:gap-1 md:gap-1 hover:text-red-600">
            <Info className="xs:hidden sm:inline" size={16} />
            <span className="xs:text-[10px] sm:text-xs md:text-sm">Help</span>
          </button>
        </div>
      </div>
  );
}