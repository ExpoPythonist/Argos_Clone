import { HighlightsData } from "../data/HighlightsData";
import { Star } from "lucide-react";

export function Highlights(){
    const products = HighlightsData();
    
    return(
        <>

        {products.map((product, index)=>
            <div key={index} className="flex flex-col flex-shrink-0 xs:w-48 sm:w-56 md:w-64 rounded-lg overflow-hidden xs:p-2 sm:p-3 md:p-4 bg-white">
                <div className="relative xs:mb-2 sm:mb-3 md:mb-4">
                    <img src={product.thumbnail} alt={product.description} className="w-full xs:h-36 sm:h-40 md:h-48 object-cover rounded-lg"/>
                    <div className="absolute top-0 left-0 bg-gray-600 text-white xs:text-[9px] sm:text-[10px] md:text-xs xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded">
                        SPONSORED
                    </div>
                     <div className="xs:w-2 xs:h-2 sm:w-2.5 sm:h-2.5 md:w-3 md:h-3 absolute xs:top-[16px] sm:top-[19px] md:top-[22px] left-[0.5px] bg-gray-600 [clip-path:polygon(0_0,100%_0,100%_100%,100%_100%)]"></div>
                </div>
            
                <div className="xs:mt-2 sm:mt-3 md:mt-4 text-gray-700 xs:text-sm sm:text-sm md:text-[16px]">
                    {product.description}
                </div> 
                <div className="flex items-center xs:gap-0.5 sm:gap-0.5 md:gap-1 xs:mt-1 sm:mt-1.5 md:mt-2">
                </div>
                <div className="text-red-800 xs:text-xs sm:text-xs md:text-sm font-semibold xs:mt-2 sm:mt-2.5 md:mt-3">{product.influencer}</div>
                  <div className="xs:text-base sm:text-lg md:text-xl font-semibold flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 xs:mb-2 sm:mb-2.5 md:mb-3">
                    {product.price}
                    <del className="xs:text-sm sm:text-base md:text-lg">{product.old_price}</del>
                    </div> 
            </div>
        )}

        </>
    )
}