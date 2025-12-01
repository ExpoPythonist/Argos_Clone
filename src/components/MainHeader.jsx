import { Search,
     ShoppingCart, Heart, User, Sparkles} from 'lucide-react';
import ArgosLogo from '../Images/ArgosLogo.png'; 
import Trevor from '../Images/Trevor.png';   

export function MainHeader() {
  return (
    <div className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4 xs:py-2 sm:py-3 md:py-4">
          <div className="flex items-center xs:gap-1 sm:gap-2 md:gap-4">
            {/* Logo */}
            <img src={ArgosLogo} alt="Argos Logo" className="xs:h-8 sm:h-10 md:h-12" />

            {/* Search Bar */}
            <div className="flex-1 flex items-center">
              <div className="relative flex-1 md:max-w-2xl">
                <Search className="absolute xs:left-2 sm:left-3 md:left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products or brands"
                  className="w-full xs:pl-8 sm:pl-10 md:pl-12 xs:pr-2 sm:pr-3 md:pr-4 xs:py-1 sm:py-1.5 md:py-2 bg-gray-100 rounded-l-full focus:outline-none focus:ring-2 focus:ring-gray-500 xs:text-xs sm:text-sm md:text-base"
                />
              </div>
              <button className="bg-gray-500 text-white xs:px-2 sm:px-3 md:px-4 xs:py-1 sm:py-1.5 md:py-2 rounded-r-full hover:bg-gray-600 xs:text-xs sm:text-sm md:text-base">
                Search
              </button>
            </div>

            {/* Ask Trevor Button */}
            <button className="xs:hidden lg:flex bg-gradient-to-r from-green-900 to-green-700 text-white xs:text-xs sm:text-xs md:text-sm font-semibold xs:pl-1 sm:pl-1.5 md:pl-2 rounded-full items-center xs:gap-1 sm:gap-1.5 md:gap-2 hover:bg-green-800">
              <span className="">
                <Sparkles className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-[15px] md:h-[15px]"/>
              </span>
              <span className="xs:hidden sm:inline">Ask Trevor</span>
              <img src={Trevor} alt="Trevor" className="xs:h-6 xs:w-6 sm:h-8 sm:w-8 md:h-10 md:w-10 rounded-full" />
            </button>

            {/* User Actions */}
            <div className="flex items-center xs:gap-2 sm:gap-4 md:gap-6">
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <User className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-6 md:h-6" />
                <span className="xs:text-[8px] sm:text-[10px] md:text-xs mt-1">Account</span>
              </button>
              <button className="xs:hidden sm:flex flex-col items-center text-gray-700 hover:text-red-600">
                <Heart className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-6 md:h-6" />
                <span className="xs:text-[8px] sm:text-[10px] md:text-xs mt-1">Wishlist</span>
              </button>
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <ShoppingCart className="xs:w-5 xs:h-5 sm:w-6 sm:h-6 md:w-6 md:h-6" />
                <span className="xs:text-[8px] sm:text-[10px] md:text-xs mt-1">Trolley</span>
              </button>
            </div>
          </div>
        </div>
      </div>
  )}