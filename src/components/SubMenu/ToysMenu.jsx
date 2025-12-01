import { ChevronDown, ChevronRight} from 'lucide-react';

export function ToysMenu(){
    return(
        <div className="xs:fixed sm:fixed md:absolute xs:p-2 sm:p-2 md:p-3 text-gray-800 xs:top-[120px] sm:top-[130px] md:top-full xs:left-[160px] sm:left-[180px] md:left-[210px] xs:mt-2 sm:mt-2 md:mt-0 bg-white xs:w-[calc(100vw-180px)] sm:w-[calc(100vw-200px)] md:w-[calc(100vw-250px)] xs:min-h-[400px] sm:min-h-[600px] md:min-h-[809px] z-40 shadow-lg border border-gray-200 xs:max-h-[80vh] sm:max-h-[85vh] md:max-h-none xs:overflow-y-auto sm:overflow-y-auto md:overflow-visible">
                      <div className="xs:text-sm sm:text-base md:text-lg xs:mb-2 sm:mb-3 md:mb-4 flex items-center font-semibold"> Shop all Toys <ChevronRight className="xs:mt-0 sm:mt-0.5 md:mt-1 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"/></div>
                      <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-5 xs:gap-3 sm:gap-4 md:gap-8">
                        <div id="1">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Shop by Age</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">1 to 2 years</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">3 to 4 years</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">5 to 8 years</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">9 to 12 years</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">13 years +</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Toy Offers</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">2 for £30</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">2 for £20</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">2 for £15</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">3 for £20</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">£10 & under Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Toys Offers</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Action Figures & Playsets</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Playsets & Figures</li>
                            </ul>
                          </div>
                        </div>
                        <div id="2">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Shop Popular Brands</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Barbie</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Bluey</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Chad Valley</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">LEGO</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Peppa Pig</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Play-doh</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Pokemon</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Squishmallows</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Tonies</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">V-Tech</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Wicked</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Games & Puzzles</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Board Games</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Jigsaws & Puzzles</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Trading Cards & Card Games</li>
                            </ul>
                          </div>
                        </div>
                        <div id="3">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Dolls & Soft Toys</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Dolls</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Doll Prams</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Soft Toys & Teddy Bears</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Dolls & Accessories</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Learning & Discovery Toys</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">LEGO</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Discovery & Science Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Literacy & Communication Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Construction Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Electronic & Tech Toys</li>
                            </ul>
                          </div>
                           <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Cars & Vehicles</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Toy Cars & Trucks</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Remote Control Cars</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Toy Vehicles</li>
                            </ul>
                          </div>
                        </div>
                        <div id="4">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Art & Creativity</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Painting & Drawing</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Toy Craft Kits</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Creative Toys</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Fancy Dress</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Costumes</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Fancy Dress Accessories</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Fancy Dress</li>
                            </ul>
                          </div>
                           <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Baby & Preschool Toys</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Early Learning Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Bouncers & Swings</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Role Play</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Interactive Learning Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Sensory Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Baby & Preschool</li>
                            </ul>
                          </div>
                        </div>
                        <div id="5">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Bikes & Wheeled Toys</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Kids Bikes</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Scooters</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Trikes</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Ride-Ons</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Electric Ride-Ons</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Wheeled Toys</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Outdoor Toys & Games</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Outdoor Games</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Paddling Pools</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Slides</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Sand & Water Tables</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Trampolines</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Inflatable Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Playhouses</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">All Outdoor Toys</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
    )
}