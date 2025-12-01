import { BadgePercent, Car, BadgePoundSterling } from 'lucide-react';

export function PromotionalBanner() {
  return (
    <div className="bg-white border-b border-gray-300">
            <div className="max-w-7xl mx-auto xs:px-2 sm:px-3 md:px-4 xs:py-2 sm:py-2.5 md:py-3 xs:flex-col sm:flex-row flex items-center xs:justify-center sm:justify-around xs:gap-2 sm:gap-0">
              <div className="flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 xs:text-xs sm:text-sm md:text-[15px]">
                <BadgePercent className="xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                <span className="">Black Friday</span>
              </div>
              <div className="flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 xs:text-xs sm:text-sm md:text-[15px]">
                <Car className="xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                <span className="xs:hidden sm:inline">Free delivery when you spend £100</span>
                <span className="xs:inline sm:hidden">Free delivery £100+</span>
              </div>
              <div className="xs:hidden lg:flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 xs:text-xs sm:text-sm md:text-[15px]">
               <BadgePoundSterling className="xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-5 md:h-5" />
                <span>Flexible credit available</span>
              </div>
            </div>
          </div>
  );
}