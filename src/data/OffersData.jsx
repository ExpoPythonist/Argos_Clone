import GamingOffers from '../Images/GamingOffers.png';
import ToysOffers from '../Images/ToysOffers.png';
import TechOffers from '../Images/TechOffers.png';
import FurnitureOffers from '../Images/FurnitureOffers.png';
export function OffersData(){
    return(
        [
    {
        "thumbnail": GamingOffers,
        "title": "Save up to 1/3 on selected gaming",
        "description": "Includes our lowest price on PlayStation 5 consoles."
    },
    {
        "thumbnail": ToysOffers,
        "title": "Save up to 50% on selected toys",
        "description": "Includes all your kids favourite brands."
    },
    {
        "thumbnail": TechOffers,
        "title": "Shop our latest tech offers",
        "description": "Includes mobiles, tablets, TVs and more."
    },
    {
        "thumbnail": FurnitureOffers,
        "title": "Save 20% on 100s of furniture lines using code FURN20",
        "description": "Free delivery available on selected lines."
    }
]
    )
}
