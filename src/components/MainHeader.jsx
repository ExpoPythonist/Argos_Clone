import { Search,
     ShoppingCart, Heart, User, Sparkles} from 'lucide-react';
import ArgosLogo from '../Images/ArgosLogo.png'; 
import Trevor from '../Images/Trevor.png';   

export function MainHeader() {
  return (
    <div className="bg-white border-b border-gray-300">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            {/* Logo */}
            <img src={ArgosLogo} alt="Argos Logo" className="h-12" />

            {/* Search Bar */}
            <div className="flex-1 flex items-center">
              <div className="relative flex-1 max-w-2xl">
                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="text"
                  placeholder="Search products or brands"
                  className="w-full pl-12 pr-4 py-2 bg-gray-100 rounded-l-full focus:outline-none focus:ring-2 focus:ring-gray-500"
                />
              </div>
              <button className="bg-gray-500 text-white px-4 py-2 rounded-r-full hover:bg-gray-600">
                Search
              </button>
            </div>

            {/* Ask Trevor Button */}
            <button className="bg-gradient-to-r from-green-900 to-green-700 text-white text-sm font-semibold pl-2 rounded-full flex items-center gap-2 hover:bg-green-800">
              <span className="">
                <Sparkles size={15}/>
              </span>
              Ask Trevor
              <img src={Trevor} alt="Trevor" className="h-10 w-10 rounded-full" />
            </button>

            {/* User Actions */}
            <div className="flex items-center gap-6">
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <User size={24} />
                <span className="text-xs mt-1">Account</span>
              </button>
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <Heart size={24} />
                <span className="text-xs mt-1">Wishlist</span>
              </button>
              <button className="flex flex-col items-center text-gray-700 hover:text-red-600">
                <ShoppingCart size={24} />
                <span className="text-xs mt-1">Trolley</span>
              </button>
            </div>
          </div>
        </div>
      </div>
  )}