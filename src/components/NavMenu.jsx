import { ChevronDown, ChevronRight} from 'lucide-react';
import { useState } from 'react';
import { Christmas } from './Christmas';
import {ChristmasMenu} from './SubMenu/ChristmasMenu.jsx';
import {ToysMenu} from './SubMenu/ToysMenu.jsx';

export function NavMenu() {

    const [activeMenu, setActiveMenu] = useState('');
    const [hoveredMenu, setHoveredMenu] = useState('');
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeSubMenu, setActiveSubMenu] = useState("");
    const [underlineWidth, setUnderlineWidth] = useState(0);

    const handleMenuClick = (menu) => {
    setActiveMenu(menu);
    setOpenDropdown(openDropdown === menu ? null : menu);
    setActiveSubMenu('');
  };

  const handleMenuHover = (menu) => {
     setHoveredMenu(menu);

    if (menu) {
      setUnderlineWidth(0);
      const interval = setInterval(() => {
        setUnderlineWidth(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          return prev + 2;
        });
      }, 0.2);
    }
  }

  const handleHover = (theHovered) => {
    setActiveSubMenu(theHovered);
  }

const shopItems = ['Christmas', 'Toys', 'Technology', 'Home & Furniture', 'Health & Beauty', 'Appliances', 'Sports & Leisure', 
                   'Jewellery & Watches', 'Baby & Nursery', 'Clothing', 'Garden & DIY', 'Gifts & Occasions', 'Inspiration & Guides', 'Brands'];
const trendingItems = ['Hot Deals', 'New Arrivals', 'Best Sellers', 'Top Rated', 'Clearance'];
const blackFridayItems = ['Today\'s Deals', 'Lightning Deals', 'Early Access', 'Gift Ideas'];

    return (
        <>
        {openDropdown && (
          <div 
            className="xs:fixed sm:fixed md:hidden inset-0 bg-black bg-opacity-30 z-30"
            onClick={() => setOpenDropdown(null)}
          />
        )}
        <div className="bg-white border-b border-gray-300 relative">
        <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4">
          <div className="flex items-center xs:gap-3 sm:gap-5 md:gap-8 xs:overflow-visible sm:overflow-visible md:overflow-visible">
            <div className="xs:static sm:static md:relative">
              <button 
                className="relative xs:py-2 sm:py-3 md:py-4 flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 hover:text-black xs:text-sm sm:text-base md:text-base whitespace-nowrap"
                onClick={() => handleMenuClick('shop')}
                onMouseEnter={() => handleMenuHover('shop')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Shop
                <ChevronDown className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-4 md:h-4" />
                {hoveredMenu === 'shop' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'shop' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'shop' && (
                <>
                  <div 
                    className="xs:fixed sm:fixed md:absolute xs:left-0 sm:left-0 md:left-0 top-full xs:top-auto sm:top-auto md:top-full mt-0 bg-white text-gray-800 xs:py-1 sm:py-1.5 md:py-2 xs:min-w-[160px] sm:min-w-[180px] md:min-w-[210px] z-50 shadow-lg border border-gray-200"
                  >
                    {shopItems.map((item, idx) => (
                      <button
                        key={idx}
                        onMouseEnter={() => handleHover(item)}
                        onClick={() => handleHover(item)}
                        className="block w-full text-left xs:px-2 xs:py-2 sm:px-3 sm:py-3 md:px-4 md:py-4 border-b border-gray-200 hover:bg-gray-100 xs:text-xs sm:text-sm md:text-base"
                      >
                        {item}
                          <span className="float-right xs:mt-0.5 sm:mt-0.5 md:mt-1"><ChevronRight className="xs:w-4 xs:h-4 sm:w-4 sm:h-4 md:w-[17px] md:h-[17px]"/></span>
                        </button>
                    ))}
                  </div>
                  {activeSubMenu === "Christmas" && (
                    <ChristmasMenu />
                  )}
                  {activeSubMenu === "Toys" && (
                    <ToysMenu />
                  )}
                </>
              )}
            </div>
            
            <div className="xs:static sm:static md:relative">
              <button 
                className="relative xs:py-2 sm:py-3 md:py-4 flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 hover:text-black xs:text-sm sm:text-base md:text-base whitespace-nowrap"
                onClick={() => handleMenuClick('trending')}
                onMouseEnter={() => handleMenuHover('trending')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Trending
                <ChevronDown className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-4 md:h-4" />
                {hoveredMenu === 'trending' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'trending' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'trending' && (
                <div className="xs:fixed sm:fixed md:absolute xs:left-0 sm:left-0 md:left-0 top-full xs:top-auto sm:top-auto md:top-full mt-0 bg-white shadow-lg border border-gray-200 rounded-b-lg xs:py-1 sm:py-1.5 md:py-2 xs:min-w-[140px] sm:min-w-[160px] md:min-w-48 z-50">
                  {trendingItems.map((item, idx) => (
                    <button
                      key={idx}
                      className="block w-full text-left xs:px-2 xs:py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 hover:bg-gray-100 xs:text-xs sm:text-xs md:text-sm"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="xs:static sm:static md:relative">
              <button 
                className="relative xs:py-2 sm:py-3 md:py-4 flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 hover:text-black xs:text-sm sm:text-base md:text-base whitespace-nowrap"
                onClick={() => handleMenuClick('black-friday')}
                onMouseEnter={() => handleMenuHover('black-friday')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Black Friday
                {hoveredMenu === 'black-friday' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'black-friday' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'black-friday' && (
                <div className="xs:fixed sm:fixed md:absolute xs:left-0 sm:left-0 md:left-0 top-full xs:top-auto sm:top-auto md:top-full mt-0 bg-white shadow-lg border border-gray-200 rounded-b-lg xs:py-1 sm:py-1.5 md:py-2 xs:min-w-[140px] sm:min-w-[160px] md:min-w-48 z-50">
                  {blackFridayItems.map((item, idx) => (
                    <button
                      key={idx}
                      className="block w-full text-left xs:px-2 xs:py-1.5 sm:px-3 sm:py-2 md:px-4 md:py-2 hover:bg-gray-100 xs:text-xs sm:text-xs md:text-sm"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      </>
    );
}