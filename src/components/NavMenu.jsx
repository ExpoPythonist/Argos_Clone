import { ChevronDown, ChevronRight, ChevronLeft, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Christmas } from './Christmas';
import {ChristmasMenu} from './SubMenu/ChristmasMenu.jsx';
import {ToysMenu} from './SubMenu/ToysMenu.jsx';
import { MainHeader } from './MainHeader.jsx';

export function NavMenu() {

    const [activeMenu, setActiveMenu] = useState('');
    const [hoveredMenu, setHoveredMenu] = useState('');
    const [openDropdown, setOpenDropdown] = useState(null);
    const [activeSubMenu, setActiveSubMenu] = useState("");
    const [underlineWidth, setUnderlineWidth] = useState(0);
    
    // Mobile menu states
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [mobileMenuLevel, setMobileMenuLevel] = useState('main'); // main, categories, subcategory, details
    const [selectedCategory, setSelectedCategory] = useState('');
    const [selectedSubCategory, setSelectedSubCategory] = useState('');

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
  
  const handleMobileMenuToggle = () => {
    setMobileMenuOpen(!mobileMenuOpen);
    setMobileMenuLevel('main');
  };
  
  const handleCategoryClick = (category) => {
    setSelectedCategory(category);
    setMobileMenuLevel('subcategory');
  };
  
  const handleSubCategoryClick = (subCategory) => {
    setSelectedSubCategory(subCategory);
    setMobileMenuLevel('details');
  };
  
  const handleBack = () => {
    if (mobileMenuLevel === 'details') {
      setMobileMenuLevel('subcategory');
    } else if (mobileMenuLevel === 'subcategory') {
      setMobileMenuLevel('categories');
    } else if (mobileMenuLevel === 'categories') {
      setMobileMenuLevel('main');
    }
  };

const shopItems = ['Christmas', 'Toys', 'Technology', 'Home & Furniture', 'Health & Beauty', 'Appliances', 'Sports & Leisure', 
                   'Jewellery & Watches', 'Baby & Nursery', 'Clothing', 'Garden & DIY', 'Gifts & Occasions', 'Inspiration & Guides', 'Brands'];
const trendingItems = ['Hot Deals', 'New Arrivals', 'Best Sellers', 'Top Rated', 'Clearance'];
const blackFridayItems = ['Today\'s Deals', 'Lightning Deals', 'Early Access', 'Gift Ideas'];

// Christmas subcategories
const christmasSubCategories = [
  'Trees, Lights & Decorations',
  'Outdoor & Inflatable Decorations',
  'Room Decorations & Wreaths',
  'Crackers & Gift Wrapping',
  'Christmas Homewares',
  'Gifts By Recipient',
  'Gifts By Price',
  'Christmas Toys',
  'Christmas Inspiration',
  'Christmas Clothing'
];

const christmasDetails = {
  'Trees, Lights & Decorations': [
    'Christmas Trees',
    'Christmas Lights',
    'Christmas Tree Decorations',
    'Christmas Baubles',
    'Advent Calendars',
    'Christmas Tree Skirts & Stands',
    'Shop All Christmas Decorations'
  ],
  'Outdoor & Inflatable Decorations': [
    'Outdoor Christmas Lights',
    'Inflatable Decorations',
    'Shop All Outdoor Decorations'
  ],
  'Room Decorations & Wreaths': [
    'Christmas Garlands & Wreaths',
    'Table & Room Decorations',
    'Christmas Stockings'
  ],
  'Crackers & Gift Wrapping': [
    'Christmas Crackers',
    'Christmas Gift Wrapping'
  ],
  'Christmas Homewares': [
    'Christmas Bedding',
    'Christmas Candles & Home Fragrance',
    'Christmas Cookware',
    'Christmas Tableware',
    'Shop All Christmas Homewares'
  ]
};

// Toys subcategories
const toysSubCategories = [
  'Shop by Age',
  'Shop Popular Brands',
  'Toy Offers',
  'Action Figures & Playsets',
  'Games & Puzzles',
  'Dolls & Soft Toys',
  'Learning & Discovery Toys',
  'Cars & Vehicles',
  'Art & Creativity',
  'Fancy Dress',
  'Baby & Preschool Toys',
  'Bikes & Wheeled Toys',
  'Outdoor Toys & Games'
];

const toysDetails = {
  'Shop by Age': [
    '1 to 2 years',
    '3 to 4 years',
    '5 to 8 years',
    '9 to 12 years',
    '13 years +'
  ],
  'Shop Popular Brands': [
    'Barbie',
    'Bluey',
    'Chad Valley',
    'LEGO',
    'Peppa Pig',
    'Play-doh',
    'Pokemon',
    'Squishmallows',
    'Tonies',
    'V-Tech',
    'Wicked'
  ],
  'Toy Offers': [
    '2 for £30',
    '2 for £20',
    '2 for £15',
    '3 for £20',
    '£10 & under Toys',
    'Toys Offers'
  ]
};

    return (
        <>
        {/* Mobile Menu Backdrop */}
        {mobileMenuOpen && (
          <div 
            className="md:hidden fixed inset-0 bg-black bg-opacity-50 z-40"
            style={{ top: '160px' }}
            onClick={handleMobileMenuToggle}
          />
        )}
        
        {/* Mobile Menu Drawer */}
        <div 
          className={`md:hidden fixed left-0 w-full bg-white z-50 overflow-y-auto ${mobileMenuOpen ? '' : 'hidden'}`}
          style={{
            top: '0px',
            height: 'calc(100vh)'
          }}
        >
          <MainHeader />

          <div className="relative h-full overflow-hidden">
          
          {/* Main Menu Level */}
          <div className={`absolute inset-0 bg-white transition-transform duration-300 ease-in-out overflow-y-auto ${mobileMenuLevel === 'main' ? 'translate-x-0' : '-translate-x-full'}`}>
            <div className="p-4">
              <div className="flex justify-between items-center mb-6 pb-4 border-b">
                <h2 className="text-xl font-bold">Shop at Argos</h2>
                <button onClick={handleMobileMenuToggle} className="p-2">
                  <X size={24} />
                </button>
              </div>
              
              <div className="space-y-1">
                <button 
                  onClick={() => setMobileMenuLevel('categories')}
                  className="w-full text-left py-4 px-2 flex items-center justify-between hover:bg-gray-100 border-b"
                >
                  <span className="text-base">Shop all categories</span>
                  <ChevronRight size={20} />
                </button>
                
                <button 
                  className="w-full text-left py-4 px-2 flex items-center justify-between hover:bg-gray-100 border-b"
                >
                  <span className="text-base">Trending</span>
                  <ChevronRight size={20} />
                </button>
                
                <button 
                  className="w-full text-left py-4 px-2 hover:bg-gray-100"
                >
                  <span className="text-base">Christmas</span>
                </button>
              </div>
              
              <div className="mt-8 pt-4 border-t">
                <h3 className="text-lg font-bold mb-4">Need Help?</h3>
                <div className="space-y-1">
                  <button className="w-full text-left py-3 px-2 text-base hover:bg-gray-100">Track Order</button>
                  <button className="w-full text-left py-3 px-2 text-base hover:bg-gray-100">Returns</button>
                  <button className="w-full text-left py-3 px-2 text-base hover:bg-gray-100">Stores</button>
                  <button className="w-full text-left py-3 px-2 text-base hover:bg-gray-100">Help</button>
                  <button className="w-full text-left py-3 px-2 text-base hover:bg-gray-100">Advice & Inspiration</button>
                </div>
              </div>
            </div>
          </div>
          
          {/* Categories Level */}
          <div className={`absolute inset-0 bg-white transition-transform duration-300 ease-in-out overflow-y-auto ${mobileMenuLevel === 'categories' ? 'translate-x-0' : mobileMenuLevel === 'main' ? 'translate-x-full' : '-translate-x-full'}`}>
            <div>
              <div className="sticky top-0 bg-white border-b p-4 flex items-center gap-3">
                <button onClick={handleBack} className="p-1">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-lg font-bold">Back to Categories</h2>
              </div>
              
              <div className="p-4 space-y-1">
                {shopItems.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleCategoryClick(item)}
                    className="w-full text-left py-4 px-2 flex items-center justify-between hover:bg-gray-100 border-b"
                  >
                    <span className="text-base">{item}</span>
                    <ChevronRight size={20} />
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Subcategory Level - Christmas/Toys specific */}
          <div className={`absolute inset-0 bg-white transition-transform duration-300 ease-in-out overflow-y-auto ${mobileMenuLevel === 'subcategory' ? 'translate-x-0' : mobileMenuLevel === 'categories' || mobileMenuLevel === 'main' ? 'translate-x-full' : '-translate-x-full'}`}>
            <div>
              <div className="sticky top-0 bg-white border-b p-4 flex items-center gap-3">
                <button onClick={handleBack} className="p-1">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-lg font-bold">{selectedCategory}</h2>
              </div>
              
              <div className="p-4 space-y-1">
                <div className="py-3 px-2 text-gray-600 text-sm">
                  Shop All {selectedCategory}
                </div>
                
                {selectedCategory === 'Christmas' && christmasSubCategories.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSubCategoryClick(item)}
                    className="w-full text-left py-4 px-2 flex items-center justify-between hover:bg-gray-100 border-b"
                  >
                    <span className="text-base">{item}</span>
                    {christmasDetails[item] && <ChevronRight size={20} />}
                  </button>
                ))}
                
                {selectedCategory === 'Toys' && toysSubCategories.map((item, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSubCategoryClick(item)}
                    className="w-full text-left py-4 px-2 flex items-center justify-between hover:bg-gray-100 border-b"
                  >
                    <span className="text-base">{item}</span>
                    {toysDetails[item] && <ChevronRight size={20} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
          
          {/* Details Level - Final items */}
          <div className={`absolute inset-0 bg-white transition-transform duration-300 ease-in-out overflow-y-auto ${mobileMenuLevel === 'details' ? 'translate-x-0' : 'translate-x-full'}`}>
            <div>
              <div className="sticky top-0 bg-white border-b p-4 flex items-center gap-3">
                <button onClick={handleBack} className="p-1">
                  <ChevronLeft size={24} />
                </button>
                <h2 className="text-lg font-bold">{selectedSubCategory}</h2>
              </div>
              
              <div className="p-4 space-y-1">
                {selectedCategory === 'Christmas' && christmasDetails[selectedSubCategory]?.map((item, idx) => (
                  <button
                    key={idx}
                    className="w-full text-left py-4 px-2 hover:bg-gray-100"
                  >
                    <span className="text-base">{item}</span>
                  </button>
                ))}
                
                {selectedCategory === 'Toys' && toysDetails[selectedSubCategory]?.map((item, idx) => (
                  <button
                    key={idx}
                    className="w-full text-left py-4 px-2 hover:bg-gray-100"
                  >
                    <span className="text-base">{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
          </div>
        </div>
        
        {/* Desktop Menu */}
        <div className="bg-white border-b border-gray-300 relative">
        <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4">
          <div className="flex items-center xs:gap-3 sm:gap-5 md:gap-8">
            
            {/* Mobile Hamburger Icon */}
            <button 
              onClick={handleMobileMenuToggle}
              className="md:hidden py-2 flex items-center gap-2"
            >
              <Menu size={24} />
            </button>
            
            <div className="xs:hidden sm:hidden md:block xs:static sm:static md:relative">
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
            
            <div className="xs:hidden sm:hidden md:block xs:static sm:static md:relative">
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
            
            <div className="xs:hidden sm:hidden md:block xs:static sm:static md:relative">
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