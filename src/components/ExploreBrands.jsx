import { ExploreBrandsData } from "../data/ExploreBrandsData";

export function ExploreBrands(){

    const goToDedicatedOffer = (title) => {
        alert(title);
    }
    const offers = ExploreBrandsData();
    return(
        <>
            {offers.map((offers, index) => 
            <div key={index} className="rounded-lg overflow-hidden">
                <button onClick={() => goToDedicatedOffer(offers.title)}>
                <img src={offers.thumbnail} alt={offers.title} className="w-full object-cover"/>
                </button>
                <div className="pt-4">
                    <h3 className="text-xl font-semibold mb-2">{offers.title}</h3>
                </div>
            </div>
            )}
        </>
    )
}