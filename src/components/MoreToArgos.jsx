import { MoreToArgosData } from "../data/MoreToArgosData";

export function MoreToArgos(){

    const goToDedicatedOffer = (title) => {
        alert(title);
    }
    const offers = MoreToArgosData();
    return(
        <>
            {offers.map((offers, index) => 
            <div key={index} className="rounded-lg overflow-hidden">
                <button onClick={() => goToDedicatedOffer(offers.title)}>
                <img src={offers.thumbnail} alt={offers.title} className="w-full object-cover"/>
                </button>
                <div className="pt-4">
                    <h3 className="text-xl font-semibold mb-2">{offers.title}</h3>
                    <p className="text-gray-600 text-sm">{offers.description}</p>
                </div>
                <button onClick={() => goToDedicatedOffer(offers.title)}
                         className="text-blue-800 underline mt-3">
                    Shop Now
                </button>
            </div>
            )}
        </>
    )
}