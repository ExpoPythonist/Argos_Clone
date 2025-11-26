import { BadgePercent, Car, BadgePoundSterling } from 'lucide-react';

export function PromotionalBanner() {
  return (
    <div className="bg-white border-b border-gray-300">
            <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-around">
              <div className="flex items-center gap-2 text-[15px]">
                <BadgePercent size={20} />
                <span className="">Black Friday</span>
              </div>
              <div className="flex items-center gap-2 text-[15px]">
                <Car size={20} />
                <span>Free delivery when you spend £100</span>
              </div>
              <div className="flex items-center gap-2 text-[15px]">
               <BadgePoundSterling size={20} />
                <span>Flexible credit available</span>
              </div>
            </div>
          </div>
  );
}