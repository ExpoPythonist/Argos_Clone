import { ChristmasData } from "../data/ChristmasData";

export function Christmas(){

    const goToChristmasOffer = (title) => {
        alert(title);
    }
    const christmas = ChristmasData();
    return(
        <>
            {christmas.map((christmas, index) => 
            <div key={index} className="rounded-lg overflow-hidden">
                <button onClick={() => goToChristmasOffer(christmas.title)}>
                <img src={christmas.thumbnail} alt={christmas.title} className="w-full h-48 object-cover"/>
                </button>
                <div className="pt-4">
                    <h3 className="text-xl font-semibold mb-2">{christmas.title}</h3>
                    <p className="text-gray-600 text-sm">{christmas.description}</p>
                </div>
                <button onClick={() => goToChristmasOffer(christmas.title)}
                         className="text-blue-800 underline mt-3">
                    Shop Now
                </button>
            </div>
            )}
        </>
    )
}