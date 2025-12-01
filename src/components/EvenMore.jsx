import { EvenMoreData } from "../data/EvenMoreData";

export function EvenMore(){

    const goToDedicatedOffer = (title) => {
        alert(title);
    }
    const offers = EvenMoreData();
    return(
        <>
            {offers.map((offers, index) => 
            <div key={index} className="rounded-lg overflow-hidden">
                <button onClick={() => goToDedicatedOffer(offers.title)}>
                <img src={offers.thumbnail} alt={offers.title} className="w-full object-cover"/>
                </button>
                <div className="xs:pt-2 sm:pt-3 md:pt-4">
                    <h3 className="xs:text-base sm:text-lg md:text-xl font-semibold xs:mb-1 sm:mb-1.5 md:mb-2">{offers.title}</h3>
                    <p className="text-gray-600 xs:text-xs sm:text-xs md:text-sm">{offers.description}</p>
                </div>
            </div>
            )}
        </>
    )
}