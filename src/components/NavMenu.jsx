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
        <div className="bg-white border-b border-gray-300 relative">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-8">
            <div className="relative">
              <button 
                className="relative py-4 flex items-center gap-2 hover:text-black"
                onClick={() => handleMenuClick('shop')}
                onMouseEnter={() => handleMenuHover('shop')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Shop
                <ChevronDown size={16} />
                {hoveredMenu === 'shop' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'shop' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'shop' && (
                <>
                  <div 
                    className="absolute top-full left-0 mt-0 bg-white text-gray-800 py-2 min-w-[210px] z-50"
                  >
                    {shopItems.map((item, idx) => (
                      <button
                        key={idx}
                        onMouseEnter={() => handleHover(item)}
                        className="block w-full text-left px-4 py-4 border-b border-gray-200 hover:bg-gray-100"
                      >
                        {item}
                          <span className="float-right mt-1"><ChevronRight size={17} className=""/></span>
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
            
            <div className="relative">
              <button 
                className="relative py-4 flex items-center gap-2 hover:text-black"
                onClick={() => handleMenuClick('trending')}
                onMouseEnter={() => handleMenuHover('trending')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Trending
                <ChevronDown size={16} />
                {hoveredMenu === 'trending' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'trending' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'trending' && (
                <div className="absolute top-full left-0 mt-0 bg-white shadow-lg border border-gray-200 rounded-b-lg py-2 min-w-48 z-50">
                  {trendingItems.map((item, idx) => (
                    <button
                      key={idx}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
                    >
                      {item}
                    </button>
                  ))}
                </div>
              )}
            </div>
            
            <div className="relative">
              <button 
                className="relative py-4 flex items-center gap-2 hover:text-black"
                onClick={() => handleMenuClick('black-friday')}
                onMouseEnter={() => handleMenuHover('black-friday')}
                onMouseLeave={() => handleMenuHover('')}
              >
                Black Friday
                {hoveredMenu === 'black-friday' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
                {openDropdown === 'black-friday' && <div className="absolute bottom-0 left-1/2 -translate-x-1/2 h-[2px] bg-red-600 transition-all" style={{width: `${underlineWidth}%`}}></div>}
              </button>
              
              {openDropdown === 'black-friday' && (
                <div className="absolute top-full left-0 mt-0 bg-white shadow-lg border border-gray-200 rounded-b-lg py-2 min-w-48 z-50">
                  {blackFridayItems.map((item, idx) => (
                    <button
                      key={idx}
                      className="block w-full text-left px-4 py-2 hover:bg-gray-100 text-sm"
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
    );
}