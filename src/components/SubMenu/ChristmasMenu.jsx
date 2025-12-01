import { ChevronDown, ChevronRight} from 'lucide-react';

export function ChristmasMenu(){
    return(
        <div className="xs:fixed sm:fixed md:absolute xs:p-2 sm:p-2 md:p-3 text-gray-800 xs:top-[120px] sm:top-[130px] md:top-full xs:left-[160px] sm:left-[180px] md:left-[210px] xs:mt-2 sm:mt-2 md:mt-0 bg-white xs:w-[calc(100vw-180px)] sm:w-[calc(100vw-200px)] md:w-[calc(100vw-250px)] xs:min-h-[400px] sm:min-h-[600px] md:min-h-[809px] z-40 shadow-lg border border-gray-200 xs:max-h-[80vh] sm:max-h-[85vh] md:max-h-none xs:overflow-y-auto sm:overflow-y-auto md:overflow-visible">
                      <div className="xs:text-sm sm:text-base md:text-lg xs:mb-2 sm:mb-3 md:mb-4 inline-flex items-center font-semibold"> Shop all Christmas <ChevronRight className="xs:mt-0 sm:mt-0.5 md:mt-1 xs:w-4 xs:h-4 sm:w-5 sm:h-5 md:w-6 md:h-6"/></div>
                      <div className="grid xs:grid-cols-1 sm:grid-cols-2 md:grid-cols-4 xs:gap-3 sm:gap-4 md:gap-8">
                        <div id="1">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Trees, Lights & Decorations</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Trees</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Lights</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Tree Decorations</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Baubles</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Advent Calendars</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Tree Skirts & Stands</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Shop All Christmas Decorations</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Outdoor & Inflatable Decorations</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Outdoor Christmas Lights</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Inflatable Decorations</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Shop All Outdoor Decorations</li>
                            </ul>
                          </div>
                        </div>
                        <div id="2">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Room Decorations & Wreaths</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Garlands & Wreaths</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Table & Room Decorations</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Stockings</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Crackers & Gift Wrapping</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Crackers</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Gift Wrapping</li>
                            </ul>
                          </div>
                           <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Christmas Homewares</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Bedding</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Candles & Home Fragrance</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Cookware</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Tableware</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Shop All Christmas Homewares</li>
                            </ul>
                          </div>
                        </div>
                        <div id="3">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Gifts By Recipient</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Gifts For Her</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Gifts For Him</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Gifts For Kids</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Shop All Gift Ideas</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Gifts By Price</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">£10 and under</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">£10 to £25</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">£25 to £50</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Over £50</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Shop All Gifts</li>
                            </ul>
                          </div>
                           <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Christmas Toys</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Themed Toys</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Top Toys This Christmas</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Gifts For Big Kids</li>
                            </ul>
                          </div>
                        </div>
                        <div id="4">
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:pb-1 sm:pb-1.5 md:pb-2">Christmas Inspiration</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Decorating Ideas</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Hosting</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Stocking Filler Ideas</li>
                            </ul>
                          </div>
                          <div className="xs:text-sm sm:text-base md:text-lg font-semibold border-b border-gray-300 xs:mb-2 sm:mb-3 md:mb-4 xs:mt-3 sm:mt-4 md:mt-5 xs:pb-1 sm:pb-1.5 md:pb-2">Christmas Clothing</div>
                          <div className="xs:text-xs sm:text-sm md:text-[15px]">
                            <ul>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3"></li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Jumpers</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Pyjamas & Nightwear</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Socks</li>
                              <li className="xs:mb-1.5 sm:mb-2 md:mb-3 hover:underline cursor-pointer">Christmas Tops & T-Shirts</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
    )
}