import Appliances from '../Images/Appliances.png';
import Furniture from '../Images/Furniture.png';
import Baby from '../Images/Baby.png';
import BlackFriday from '../Images/BlackFriday.png';
import Technology from '../Images/Technology.png';
import Gaming from '../Images/Gaming.png';
import Toys from '../Images/Toys.png';
import Sports from '../Images/Sports.png';
import Christmas from '../Images/Christmas.png';
import Clearance from '../Images/Clearance.png';
import GardenDIY from '../Images/GardenDIY.png';
import Gifts from '../Images/Gifts.png';
import Health from '../Images/Health.png';
import Inspiration from '../Images/Inspiration.png';
import Jewellery from '../Images/Jewellery.png';
import KeepingWarm from '../Images/KeepingWarm.png';
import PetCare from '../Images/PetCare.png';
import TuClothing from '../Images/TuClothing.png';

import { ChevronRight} from 'lucide-react';

const categories = [
    { name: 'Black Friday', icon: BlackFriday, active: true },
    { name: 'Christmas', icon: Christmas },
    { name: 'Keeping warm', icon: KeepingWarm },
    { name: 'Home & furniture', icon: Furniture },
    { name: 'Technology', icon: Technology },
    { name: 'Gaming', icon: Gaming },
    { name: 'Toys', icon: Toys },
    { name: 'Appliances & floorcare', icon: Appliances },
    { name: 'Tu clothing', icon: TuClothing },
    { name: 'Health & beauty', icon: Health },
    { name: 'Garden & DIY', icon: GardenDIY },
    { name: 'Sports & leisure', icon: Sports },
    { name: 'Baby & nursery', icon: Baby },
    { name: 'Jewellery & watches', icon: Jewellery },
    { name: 'Pet care', icon: PetCare },
    { name: 'Gifts & parties', icon: Gifts },
    { name: 'Inspiration', icon: Inspiration },
    { name: 'Clearance', icon: Clearance },
  ];

export function Categories() {

  return (
    <div className="bg-white py-6">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center gap-8 overflow-x-auto scrollbar-hide">
            {categories.map((cat, idx) => (
              <button
                key={idx}
              >
                <div className={`flex-shrink-0 flex flex-col items-center gap-4 rounded-xl w-[90px] h-[90px] transition-all ${
                  cat.active ? 'bg-gray-800 text-white' : 'bg-gray-100 hover:bg-gray-200'
                }`}>
                    <img src={cat.icon} alt={cat.name} className="" />
                </div>
                
                <span className="text-xs text-center whitespace-wrap hover:underline">{cat.name}</span>
              </button>
            ))}
            <button className="flex-shrink-0 w-16 h-16 rounded-full bg-blue-600 text-white flex items-center justify-center hover:bg-blue-700">
              <ChevronRight size={24} />
            </button>
          </div>
        </div>
      </div>
  );
}