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
      <div className="max-w-7xl mx-auto px-4 py-6">
        <div className="relative h-96 rounded-xl overflow-hidden">
           <img src={slides[currentSlide]} className="object-cover w-full h-full" alt={`Slide ${currentSlide + 1}`} />
        </div>
      </div>
      {/* Buttons under slide */}
      {currentSlide === 0 && (
        <div className='grid grid-cols-4 gap-4 text-white text-[15px] font-semibold mx-4 mb-4'>
          <div className='bg-red-600 p-4 rounded-lg flex items-center justify-center'>Shop technology</div>
          <div className='bg-red-600 p-4 rounded-lg flex items-center justify-center'>Shop toys</div>
          <div className='bg-red-600 p-4 rounded-lg flex items-center justify-center'>Shop home & furniture</div>
          <div className='bg-red-600 p-4 rounded-lg flex items-center justify-center'>Shop appliances</div>
        </div>
      )}
      {currentSlide === 1 && (
        <div className='grid grid-cols-4 gap-4 text-white text-[15px] font-semibold mx-4 mb-4'>
          <div className='bg-black p-4 rounded-lg flex items-center justify-center'>Shop all Black Friday</div>
          <div className='bg-black p-4 rounded-lg flex items-center justify-center'>Shop technology</div>
          <div className='bg-black p-4 rounded-lg flex items-center justify-center'>Shop toys</div>
          <div className='bg-black p-4 rounded-lg flex items-center justify-center'>Shop home & furniture</div>
        </div>
      )}
      <div className='bg-green-700 text-white items-center justify-around text-[15px] py-4 rounded-md max-w-7xl mx-4 px-4 mb-4 flex gap-2'>
        <span className="font-semibold">Price <br /> Guarantee*</span>
       <span>Prices won't go lower before Christmas on our Price
        Guarantee badged products.<br /> If they do, we'll give you
        a voucher for the difference.</span>
        <span className="font-bold px-2 py-2 border-l border-white cursor-pointer">Find out more</span>
      </div>
        
      <div className='text-3xl font-semibold m-6'>
         Our latest offers
      </div>
        <div className='grid grid-cols-4 gap-4 max-w-7xl mx-4 mb-8'>
            <Offers />
        </div>
        <div className="max-w-7xl mx-4 mb-4 h-[230px] overflow-y-hidden rounded-lg">
          <img src={SamBanner} alt="SAMSUNG" className="w-full rounded-lg"/>
        </div>
        <div className="max-w-7xl mx-4 mb-8 h-[230px] overflow-y-hidden rounded-lg">
          <img src={TCLBanner} alt="TCL" className="w-full rounded-lg"/>
        </div>
        <div className='text-3xl font-semibold m-6'>
         Popular products
      </div>
        <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 pb-8">
            <PopularProducts />
        </div>
        <div className='text-3xl font-semibold m-6'>
         Get ready for Christmas
      </div>
        <div className='grid grid-cols-4 gap-4 max-w-7xl mx-4 mb-8'>
            <Christmas />
        </div>
        <div className='text-3xl font-semibold m-6'>
         More to Argos
      </div>
        <div className='grid grid-cols-2 gap-4 max-w-7xl mx-4 mb-8'>
            <MoreToArgos />
        </div>
        <div className='grid grid-cols-4 gap-4 max-w-7xl mx-4 mb-8'>
            <RandomOffers />
        </div>
        <div className='text-3xl font-semibold m-6'>
         Explore our brands
      </div>
        <div className='grid grid-cols-4 gap-4 max-w-7xl mx-4 mb-8'>
            <ExploreBrands />
        </div>
         <div className='text-3xl font-semibold m-6'>
         Even more to Argos
      </div>
        <div className='grid grid-cols-4 gap-4 max-w-7xl mx-4 mb-8'>
            <EvenMore />
        </div>
        <div className="max-w-7xl mx-4 mb-4 h-[230px] overflow-y-hidden rounded-lg">
          <img src={BlackFridayBanner} alt="Black Friday" className="w-full rounded-lg"/>
        </div>
        <div className="grid grid-cols-2 bg-black text-white max-w-7xl mx-4 mb-4 rounded-lg overflow-hidden">
            <div className="flex flex-col justify-center items-start px-12 py-10 gap-3">
                <div className="text-2xl font-bold mb-1">Pay no interest for up to 6 months</div>
                <div className="text-base leading-relaxed">when you spend £150+ and you pay your full balance within the plan period.</div>
                <div className="text-base font-bold">Representative 34.9% APR variable.</div>
                <div className="text-base mt-2">Offer ends 23:59 on 02/12/25.</div>
                <div className="text-sm">Credit subject to status. T&Cs apply.</div>
                <button className="border-2 border-white px-8 py-2 rounded-md text-base font-semibold mt-3 hover:bg-white hover:text-black transition-colors">
                    Learn more
                </button>
            </div>
            <div className="flex items-center justify-center p-5">
                <img src={NoIntBanImg} alt="No Interest Banner" className="w-full h-full object-contain rounded-xl"/>
            </div>
        </div>
         <div className='text-lg font-semibold mx-6 mb-3 text-gray-800'>
         *Credit plans available with the Argos Card
      </div>
         <div className='text-sm mx-6 text-gray-800'>
         With the Argos Card, no interest will be charged if you pay in full within your credit plan period and keep your account up-to-date.
         If you don't pay in full, you'll be charged interest on any balance remaining at the end of the plan. 
         This interest will be backdated to the date of purchase.
      </div>
      <div className='text-3xl font-semibold m-6'>
         Highlights from our brands
      </div>
       <div className="flex gap-4 overflow-x-auto scrollbar-hide px-4 pb-8">
            <Highlights />
        </div>
        <div className="bg-[#135ca3] text-white max-w-7xl mx-4 py-4 mb-4 flex items-center justify-center overflow-hidden">
           <div className="font-semibold text-xl">Find your nearest store</div>
           <div className="border border-white w-[300px] h-12 pl-[1px] pt-[1px] ml-4 rounded">
            <input className="w-[190px] h-11 bg-white p-2 outline-none" 
                   type="text" 
                   placeholder="Town or postcode"/>
            <button className="bg-transparent pl-3 text-white font-semibold px-4 py-2 h-11 w-[107px] hover:bg-[#0e4174]">Let's go</button>
           </div>
        </div>
    </div>
  );
};

export default ArgosHomepage;