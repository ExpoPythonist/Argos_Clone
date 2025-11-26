import { PopularProductsData } from "../data/PopularProductsData";
import { Star } from "lucide-react";

export function PopularProducts(){
    const products = PopularProductsData();
    
    const fullStars = (rating) => Math.floor(rating);
    const partialFill = (rating) => (rating - Math.floor(rating)) * 100;


    return(
        <>

        {products.map((product, index)=>
            <div key={index} className="flex flex-col flex-shrink-0 w-64 rounded-lg overflow-hidden p-4 bg-white">
                <img src={product.thumbnail} alt={product.description} className="w-full mb-4 h-48 object-cover rounded-lg"/>
                <div className="">
                {product.new && (
                    <div className="bg-[#00b0e8] inline-block text-gray-700 text-[14px] font-semibold px-2 py-1 mr-2 mb-2">New</div>
                )}
                {product.hot_product && (
                    <div className="bg-red-600 inline-block text-white text-[14px] px-2 py-1 rounded mr-2 mb-2">Hot Product</div>
                )}
                {product.free_delivery && (
                    <div className="bg-[#083467] inline-block text-white text-[14px] px-2 py-1 rounded mr-2 mb-2">Free Delivery</div>
                )}
                {product.exclusive && (
                    <div className="bg-[#069f3b] inline-block text-white text-[14px] px-2 py-1 mr-2 mb-2">Exclusive</div>
                )}
                {product.price_guarantee && (
                    <div className="bg-[#069f3b] inline-block text-white text-[14px] px-2 py-1 rounded mr-2 mb-2">Price Guarantee</div>
                )}
                {product.category && (
                    <div className="bg-black inline-block text-white text-[14px] px-2 py-1 rounded mr-2 mb-2">{product.category}</div>
                )}
                {product.special_offer && (
                    <div className="bg-[#069f3b] inline-block text-white text-[14px] px-2 py-1 rounded mr-2 mb-2">Special Offer</div>
                )}
                </div>
            
                <div className="mt-4 text-gray-700 text-[16px]">
                    {product.description}
                </div> 
                <div className="flex items-center gap-1 mt-2">
        
                {Array.from({ length: 5 }).map((_, index) => {
                  const full = fullStars(product.star_rating);
                  const partial = partialFill(product.star_rating);

    if (index < full) {
        return (
            <Star
                key={index}
                size={20}
                fill="#facc15"
                color="#facc15"
            />
        );
    }
    if (index === full && partial > 0) {
        return (
            <div key={index} style={{ position: "relative", width: 20, height: 20 }}>
                <Star size={20} fill="#e5e7eb" color="#e5e7eb" />

                <div
                    style={{
                        position: "absolute",
                        inset: 0,
                        overflow: "hidden",
                        width: `${partial}%`
                    }}
                >
                    <Star size={20} fill="#facc15" color="#facc15" />
                </div>
            </div>
        );
    }

    return (
        <Star
            key={index}
            size={20}
            fill="#e5e7eb"
            color="#e5e7eb"
        />
    );
})}

                 <p className="text-sm flex items-center">({product.votes})</p>
                </div>
                <div className="text-red-800 text-sm font-semibold mt-3">{product.influencer}</div>
                  <div className="text-xl font-semibold flex items-center gap-2 mb-3">
                    {product.price}
                    <del>{product.old_price}</del>
                    </div>   
                  <button onClick={() => alert(`Added to trolley - ${product.description}`)}
                          className="bg-[#2e7d32] text-white font-semibold w-full px-4 py-2 rounded mt-auto">
                    Add to trolley
                  </button>  
            </div>
        )}

        </>
    )
}