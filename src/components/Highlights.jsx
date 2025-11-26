import { HighlightsData } from "../data/HighlightsData";
import { Star } from "lucide-react";

export function Highlights(){
    const products = HighlightsData();
    
    return(
        <>

        {products.map((product, index)=>
            <div key={index} className="flex flex-col flex-shrink-0 w-64 rounded-lg overflow-hidden p-4 bg-white">
                <div className="relative mb-4">
                    <img src={product.thumbnail} alt={product.description} className="w-full h-48 object-cover rounded-lg"/>
                    <div className="absolute top-0 left-0 bg-gray-600 text-white text-xs px-2 py-1 rounded">
                        SPONSORED
                    </div>
                     <div className="w-3 h-3 absolute top-[22px] left-[0.5px] bg-gray-600 [clip-path:polygon(0_0,100%_0,100%_100%,100%_100%)]"></div>
                </div>
            
                <div className="mt-4 text-gray-700 text-[16px]">
                    {product.description}
                </div> 
                <div className="flex items-center gap-1 mt-2">
                </div>
                <div className="text-red-800 text-sm font-semibold mt-3">{product.influencer}</div>
                  <div className="text-xl font-semibold flex items-center gap-2 mb-3">
                    {product.price}
                    <del>{product.old_price}</del>
                    </div> 
            </div>
        )}

        </>
    )
}