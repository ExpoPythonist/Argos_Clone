import React, { useState, useEffect } from 'react';
import Slide1 from '../Images/Slide1.png';
import Slide2 from '../Images/Slide2.png'; 
import SamBanner from '../Images/SamBanner.png';
import TCLBanner from '../Images/TCLBanner.png';
import { Categories } from '../components/Categories';
import { TopNav } from '../components/TopNav';
import { MainHeader } from '../components/MainHeader';
import { PromotionalBanner } from '../components/PromotionalBanner';
import { Offers } from '../components/Offers';
import { PopularProducts } from '../components/PopularProducts';
import { NavMenu } from '../components/NavMenu';
import { Christmas } from '../components/Christmas';
import { MoreToArgos } from '../components/MoreToArgos';
import { RandomOffers } from '../components/RandomOffers';
import { ExploreBrands } from '../components/ExploreBrands';
import { EvenMore } from '../components/EvenMore';
import BlackFridayBanner from '../Images/BlackFridayBanner.png';
import NoIntBanImg from '../Images/NoIntBanImg.png';
import { Highlights } from '../components/Highlights';

const ArgosHomepage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [Slide1, Slide2];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => {
        const nextSlide = (prev + 1) % slides.length;
        return nextSlide;
      });
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen">
      {/* Top Navigation Bar */}
      <TopNav />

      {/* Main Header */}
      <MainHeader />

      {/* Navigation Menu */}
      <NavMenu />

      {/* Promotional Banner */}
      <PromotionalBanner />

      {/* Categories */}
      <Categories />

      {/* Slider Section */}
      <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4 xs:py-3 sm:py-4 md:py-6">
        <div className="relative xs:h-48 sm:h-64 md:h-96 rounded-xl overflow-hidden">
           <img src={slides[currentSlide]} className="object-cover w-full h-full" alt={`Slide ${currentSlide + 1}`} />
        </div>
      </div>
      {/* Buttons under slide */}
      {currentSlide === 0 && (
        <div className='grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 text-white xs:text-xs sm:text-sm md:text-[15px] font-semibold xs:mx-2 sm:mx-3 md:mx-4 xs:mb-2 sm:mb-3 md:mb-4'>
          <div className='bg-red-600 xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop technology</div>
          <div className='bg-red-600 xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop toys</div>
          <div className='bg-red-600 xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop home & furniture</div>
          <div className='bg-red-600 xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop appliances</div>
        </div>
      )}
      {currentSlide === 1 && (
        <div className='grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 text-white xs:text-xs sm:text-sm md:text-[15px] font-semibold xs:mx-2 sm:mx-3 md:mx-4 xs:mb-2 sm:mb-3 md:mb-4'>
          <div className='bg-black xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop all Black Friday</div>
          <div className='bg-black xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop technology</div>
          <div className='bg-black xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop toys</div>
          <div className='bg-black xs:p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-center xs:text-center'>Shop home & furniture</div>
        </div>
      )}
      <div className='bg-green-700 text-white items-center xs:justify-center sm:justify-center md:justify-around xs:text-xs sm:text-sm md:text-[15px] xs:py-2 sm:py-3 md:py-4 rounded-md max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:px-2 sm:px-3 md:px-4 xs:mb-2 sm:mb-3 md:mb-4 xs:flex-col sm:flex-row md:flex gap-2'>
        <span className="font-semibold xs:text-center sm:text-left">Price <br className="xs:hidden md:inline" /> Guarantee*</span>
       <span className="xs:text-center sm:text-left xs:text-xs sm:text-sm md:text-base">Prices won't go lower before Christmas on our Price
        Guarantee badged products.<br className="xs:hidden md:inline" /> If they do, we'll give you
        a voucher for the difference.</span>
        <span className="font-bold xs:px-2 xs:py-1 sm:px-2 sm:py-2 md:px-2 md:py-2 xs:border-t sm:border-l md:border-l border-white cursor-pointer xs:text-xs sm:text-sm md:text-base">Find out more</span>
      </div>
        
      <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Our latest offers
      </div>
        <div className='grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <Offers />
        </div>
        <div className="max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-2 sm:mb-3 md:mb-4 xs:h-[120px] sm:h-[180px] md:h-[230px] overflow-y-hidden rounded-lg">
          <img src={SamBanner} alt="SAMSUNG" className="w-full rounded-lg"/>
        </div>
        <div className="max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8 xs:h-[120px] sm:h-[180px] md:h-[230px] overflow-y-hidden rounded-lg">
          <img src={TCLBanner} alt="TCL" className="w-full rounded-lg"/>
        </div>
        <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Popular products
      </div>
        <div className="flex xs:gap-2 sm:gap-3 md:gap-4 overflow-x-auto scrollbar-hide xs:px-2 sm:px-3 md:px-4 xs:pb-4 sm:pb-6 md:pb-8">
            <PopularProducts />
        </div>
        <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Get ready for Christmas
      </div>
        <div className='grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <Christmas />
        </div>
        <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         More to Argos
      </div>
        <div className='grid xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <MoreToArgos />
        </div>
        <div className='grid xs:grid-cols-2 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <RandomOffers />
        </div>
        <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Explore our brands
      </div>
        <div className='grid xs:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <ExploreBrands />
        </div>
         <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Even more to Argos
      </div>
        <div className='grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xs:gap-2 sm:gap-3 md:gap-4 max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-4 sm:mb-6 md:mb-8'>
            <EvenMore />
        </div>
        <div className="max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-2 sm:mb-3 md:mb-4 xs:h-[120px] sm:h-[180px] md:h-[230px] overflow-y-hidden rounded-lg">
          <img src={BlackFridayBanner} alt="Black Friday" className="w-full rounded-lg"/>
        </div>
        <div className="grid xs:grid-cols-1 sm:grid-cols-1 md:grid-cols-2 bg-black text-white max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:mb-2 sm:mb-3 md:mb-4 rounded-lg overflow-hidden">
            <div className="flex flex-col justify-center xs:items-center sm:items-center md:items-start xs:px-4 sm:px-6 md:px-12 xs:py-4 sm:py-6 md:py-10 xs:gap-2 sm:gap-2.5 md:gap-3">
                <div className="xs:text-lg sm:text-xl md:text-2xl font-bold xs:mb-0.5 sm:mb-0.5 md:mb-1 xs:text-center sm:text-center md:text-left">Pay no interest for up to 6 months</div>
                <div className="xs:text-sm sm:text-sm md:text-base leading-relaxed xs:text-center sm:text-center md:text-left">when you spend £150+ and you pay your full balance within the plan period.</div>
                <div className="xs:text-sm sm:text-sm md:text-base font-bold xs:text-center sm:text-center md:text-left">Representative 34.9% APR variable.</div>
                <div className="xs:text-sm sm:text-sm md:text-base xs:mt-1 sm:mt-1.5 md:mt-2 xs:text-center sm:text-center md:text-left">Offer ends 23:59 on 02/12/25.</div>
                <div className="xs:text-xs sm:text-xs md:text-sm xs:text-center sm:text-center md:text-left">Credit subject to status. T&Cs apply.</div>
                <button className="border-2 border-white xs:px-4 xs:py-1.5 sm:px-6 sm:py-2 md:px-8 md:py-2 rounded-md xs:text-sm sm:text-sm md:text-base font-semibold xs:mt-2 sm:mt-2.5 md:mt-3 hover:bg-white hover:text-black transition-colors">
                    Learn more
                </button>
            </div>
            <div className="xs:hidden sm:hidden md:flex items-center justify-center xs:p-3 sm:p-4 md:p-5">
                <img src={NoIntBanImg} alt="No Interest Banner" className="w-full h-full object-contain rounded-xl"/>
            </div>
        </div>
         <div className='xs:text-sm sm:text-base md:text-lg font-semibold xs:mx-3 sm:mx-4 md:mx-6 xs:mb-2 sm:mb-2.5 md:mb-3 text-gray-800'>
         *Credit plans available with the Argos Card
      </div>
         <div className='xs:text-xs sm:text-xs md:text-sm xs:mx-3 sm:mx-4 md:mx-6 text-gray-800 xs:mb-4 sm:mb-6 md:mb-8'>
         With the Argos Card, no interest will be charged if you pay in full within your credit plan period and keep your account up-to-date.
         If you don't pay in full, you'll be charged interest on any balance remaining at the end of the plan. 
         This interest will be backdated to the date of purchase.
      </div>
      <div className='xs:text-xl sm:text-2xl md:text-3xl font-semibold xs:m-3 sm:m-4 md:m-6'>
         Highlights from our brands
      </div>
       <div className="flex xs:gap-2 sm:gap-3 md:gap-4 overflow-x-auto scrollbar-hide xs:px-2 sm:px-3 md:px-4 xs:pb-4 sm:pb-6 md:pb-8">
            <Highlights />
        </div>
        <div className="bg-[#135ca3] text-white max-w-7xl xs:mx-2 sm:mx-3 md:mx-4 xs:py-3 sm:py-3 md:py-4 xs:mb-2 sm:mb-3 md:mb-4 xs:flex-col sm:flex-row md:flex flex items-center justify-center overflow-hidden xs:gap-2 sm:gap-0 md:gap-0">
           <div className="font-semibold xs:text-base sm:text-lg md:text-xl xs:text-center">Find your nearest store</div>
           <div className="border border-white xs:w-[280px] sm:w-[300px] md:w-[300px] xs:h-10 sm:h-11 md:h-12 pl-[1px] pt-[1px] xs:ml-0 sm:ml-4 md:ml-4 rounded">
            <input className="xs:w-[170px] sm:w-[180px] md:w-[190px] xs:h-9 sm:h-10 md:h-11 bg-white xs:p-1.5 sm:p-2 md:p-2 outline-none xs:text-sm sm:text-sm md:text-base" 
                   type="text" 
                   placeholder="Town or postcode"/>
            <button className="bg-transparent xs:pl-2 sm:pl-3 md:pl-3 text-white font-semibold xs:px-3 xs:py-1.5 sm:px-4 sm:py-2 md:px-4 md:py-2 xs:h-9 sm:h-10 md:h-11 xs:w-[107px] sm:w-[107px] md:w-[107px] hover:bg-[#0e4174] xs:text-sm sm:text-sm md:text-base">Let's go</button>
           </div>
        </div>
    </div>
  );
};

export default ArgosHomepage;