import { ChevronDown, ChevronRight} from 'lucide-react';

export function ToysMenu(){
    return(
        <div className="absolute p-3 text-gray-800 top-full left-[210px] mt-0 bg-white w-[calc(100vw-250px)] min-h-[809px] z-40">
                      <div className="text-lg mb-4 inline-block flex items-center font-semibold"> Shop all Toys <ChevronRight className="mt-1"/></div>
                      <div className="grid grid-cols-5 gap-8">
                        <div id="1">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Shop by Age</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">1 to 2 years</li>
                              <li className="mb-3">3 to 4 years</li>
                              <li className="mb-3">5 to 8 years</li>
                              <li className="mb-3">9 to 12 years</li>
                              <li className="mb-3">13 years +</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Toy Offers</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">2 for £30</li>
                              <li className="mb-3">2 for £20</li>
                              <li className="mb-3">2 for £15</li>
                              <li className="mb-3">3 for £20</li>
                              <li className="mb-3">£10 & under Toys</li>
                              <li className="mb-3">Toys Offers</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Action Figures & Playsets</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Playsets & Figures</li>
                            </ul>
                          </div>
                        </div>
                        <div id="2">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Shop Popular Brands</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Barbie</li>
                              <li className="mb-3">Bluey</li>
                              <li className="mb-3">Chad Valley</li>
                              <li className="mb-3">LEGO</li>
                              <li className="mb-3">Peppa Pig</li>
                              <li className="mb-3">Play-doh</li>
                              <li className="mb-3">Pokemon</li>
                              <li className="mb-3">Squishmallows</li>
                              <li className="mb-3">Tonies</li>
                              <li className="mb-3">V-Tech</li>
                              <li className="mb-3">Wicked</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Games & Puzzles</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Board Games</li>
                              <li className="mb-3">Jigsaws & Puzzles</li>
                              <li className="mb-3">Trading Cards & Card Games</li>
                            </ul>
                          </div>
                        </div>
                        <div id="3">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Dolls & Soft Toys</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Dolls</li>
                              <li className="mb-3">Doll Prams</li>
                              <li className="mb-3">Soft Toys & Teddy Bears</li>
                              <li className="mb-3">All Dolls & Accessories</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Learning & Discovery Toys</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">LEGO</li>
                              <li className="mb-3">Discovery & Science Toys</li>
                              <li className="mb-3">Literacy & Communication Toys</li>
                              <li className="mb-3">Construction Toys</li>
                              <li className="mb-3">Electronic & Tech Toys</li>
                            </ul>
                          </div>
                           <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Cars & Vehicles</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Toy Cars & Trucks</li>
                              <li className="mb-3">Remote Control Cars</li>
                              <li className="mb-3">All Toy Vehicles</li>
                            </ul>
                          </div>
                        </div>
                        <div id="4">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Art & Creativity</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Painting & Drawing</li>
                              <li className="mb-3">Toy Craft Kits</li>
                              <li className="mb-3">All Creative Toys</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Fancy Dress</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Costumes</li>
                              <li className="mb-3">Fancy Dress Accessories</li>
                              <li className="mb-3">All Fancy Dress</li>
                            </ul>
                          </div>
                           <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Baby & Preschool Toys</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Early Learning Toys</li>
                              <li className="mb-3">Bouncers & Swings</li>
                              <li className="mb-3">Role Play</li>
                              <li className="mb-3">Interactive Learning Toys</li>
                              <li className="mb-3">Sensory Toys</li>
                              <li className="mb-3">All Baby & Preschool</li>
                            </ul>
                          </div>
                        </div>
                        <div id="5">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Bikes & Wheeled Toys</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Kids Bikes</li>
                              <li className="mb-3">Scooters</li>
                              <li className="mb-3">Trikes</li>
                              <li className="mb-3">Ride-Ons</li>
                              <li className="mb-3">Electric Ride-Ons</li>
                              <li className="mb-3">All Wheeled Toys</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Outdoor Toys & Games</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Outdoor Games</li>
                              <li className="mb-3">Paddling Pools</li>
                              <li className="mb-3">Slides</li>
                              <li className="mb-3">Sand & Water Tables</li>
                              <li className="mb-3">Trampolines</li>
                              <li className="mb-3">Inflatable Toys</li>
                              <li className="mb-3">Playhouses</li>
                              <li className="mb-3">All Outdoor Toys</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
    )
}