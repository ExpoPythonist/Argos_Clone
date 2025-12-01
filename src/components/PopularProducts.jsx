import { PopularProductsData } from "../data/PopularProductsData";
import { Star } from "lucide-react";

export function PopularProducts(){
    const products = PopularProductsData();
    
    const fullStars = (rating) => Math.floor(rating);
    const partialFill = (rating) => (rating - Math.floor(rating)) * 100;


    return(
        <>

        {products.map((product, index)=>
            <div key={index} className="flex flex-col flex-shrink-0 xs:w-48 sm:w-56 md:w-64 rounded-lg overflow-hidden xs:p-2 sm:p-3 md:p-4 bg-white">
                <img src={product.thumbnail} alt={product.description} className="w-full xs:mb-2 sm:mb-3 md:mb-4 xs:h-36 sm:h-40 md:h-48 object-cover rounded-lg"/>
                <div className="">
                {product.new && (
                    <div className="bg-[#00b0e8] inline-block text-gray-700 xs:text-[10px] sm:text-xs md:text-[14px] font-semibold xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">New</div>
                )}
                {product.hot_product && (
                    <div className="bg-red-600 inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">Hot Product</div>
                )}
                {product.free_delivery && (
                    <div className="bg-[#083467] inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">Free Delivery</div>
                )}
                {product.exclusive && (
                    <div className="bg-[#069f3b] inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">Exclusive</div>
                )}
                {product.price_guarantee && (
                    <div className="bg-[#069f3b] inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">Price Guarantee</div>
                )}
                {product.category && (
                    <div className="bg-black inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">{product.category}</div>
                )}
                {product.special_offer && (
                    <div className="bg-[#069f3b] inline-block text-white xs:text-[10px] sm:text-xs md:text-[14px] xs:px-1 xs:py-0.5 sm:px-1.5 sm:py-0.5 md:px-2 md:py-1 rounded xs:mr-1 xs:mb-1 sm:mr-1.5 sm:mb-1.5 md:mr-2 md:mb-2">Special Offer</div>
                )}
                </div>
            
                <div className="xs:mt-2 sm:mt-3 md:mt-4 text-gray-700 xs:text-sm sm:text-sm md:text-[16px]">
                    {product.description}
                </div> 
                <div className="flex items-center xs:gap-0.5 sm:gap-0.5 md:gap-1 xs:mt-1 sm:mt-1.5 md:mt-2">
        
                {Array.from({ length: 5 }).map((_, index) => {
                  const full = fullStars(product.star_rating);
                  const partial = partialFill(product.star_rating);

    if (index < full) {
        return (
            <Star
                key={index}
                className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
                fill="#facc15"
                color="#facc15"
            />
        );
    }
    if (index === full && partial > 0) {
        return (
            <div key={index} className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" style={{ position: "relative" }}>
                <Star className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="#e5e7eb" color="#e5e7eb" />

                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        overflow: "hidden",
                        width: `${partial}%`
                    }}
                >
                    <Star className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5" fill="#facc15" color="#facc15" />
                </div>
            </div>
        );
    }

    return (
        <Star
            key={index}
            className="xs:w-3 xs:h-3 sm:w-4 sm:h-4 md:w-5 md:h-5"
            fill="#e5e7eb"
            color="#e5e7eb"
        />
    );
})}

                 <p className="xs:text-xs sm:text-xs md:text-sm flex items-center">({product.votes})</p>
                </div>
                <div className="text-red-800 xs:text-xs sm:text-xs md:text-sm font-semibold xs:mt-2 sm:mt-2.5 md:mt-3">{product.influencer}</div>
                  <div className="xs:text-base sm:text-lg md:text-xl font-semibold flex items-center xs:gap-1 sm:gap-1.5 md:gap-2 xs:mb-2 sm:mb-2.5 md:mb-3">
                    {product.price}
                    <del className="xs:text-sm sm:text-base md:text-lg">{product.old_price}</del>
                    </div>   
                  <button onClick={() => alert(`Added to trolley - ${product.description}`)}
                          className="bg-[#2e7d32] text-white font-semibold w-full xs:px-2 xs:py-1.5 sm:px-3 sm:py-1.5 md:px-4 md:py-2 rounded mt-auto xs:text-sm sm:text-sm md:text-base">
                    Add to trolley
                  </button>  
            </div>
        )}

        </>
    )
}