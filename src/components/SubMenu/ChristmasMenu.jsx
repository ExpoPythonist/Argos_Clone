import { ChevronDown, ChevronRight} from 'lucide-react';

export function ChristmasMenu(){
    return(
        <div className="absolute p-3 text-gray-800 top-full left-[210px] mt-0 bg-white w-[calc(100vw-250px)] min-h-[809px] z-40">
                      <div className="text-lg mb-4 inline-block flex items-center font-semibold"> Shop all Christmas <ChevronRight className="mt-1"/></div>
                      <div className="grid grid-cols-4 gap-8">
                        <div id="1">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Trees, Lights & Decorations</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Christmas Trees</li>
                              <li className="mb-3">Christmas Lights</li>
                              <li className="mb-3">Christmas Tree Decorations</li>
                              <li className="mb-3">Christmas Baubles</li>
                              <li className="mb-3">Advent Calendars</li>
                              <li className="mb-3">Christmas Tree Skirts & Stands</li>
                              <li className="mb-3">Shop All Christmas Decorations</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Outdoor & Inflatable Decorations</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Outdoor Christmas Lights</li>
                              <li className="mb-3">Inflatable Decorations</li>
                              <li className="mb-3">Shop All Outdoor Decorations</li>
                            </ul>
                          </div>
                        </div>
                        <div id="2">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Room Decorations & Wreaths</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Christmas Garlands & Wreaths</li>
                              <li className="mb-3">Table & Room Decorations</li>
                              <li className="mb-3">Christmas Stockings</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Crackers & Gift Wrapping</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Christmas Crackers</li>
                              <li className="mb-3">Christmas Gift Wrapping</li>
                            </ul>
                          </div>
                           <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Christmas Homewares</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Christmas Bedding</li>
                              <li className="mb-3">Christmas Candles & Home Fragrance</li>
                              <li className="mb-3">Christmas Cookware</li>
                              <li className="mb-3">Christmas Tableware</li>
                              <li className="mb-3">Shop All Christmas Homewares</li>
                            </ul>
                          </div>
                        </div>
                        <div id="3">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Gifts By Recipient</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Gifts For Her</li>
                              <li className="mb-3">Gifts For Him</li>
                              <li className="mb-3">Gifts For Kids</li>
                              <li className="mb-3">Shop All Gift Ideas</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Gifts By Price</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">£10 and under</li>
                              <li className="mb-3">£10 to £25</li>
                              <li className="mb-3">£25 to £50</li>
                              <li className="mb-3">Over £50</li>
                              <li className="mb-3">Shop All Gifts</li>
                            </ul>
                          </div>
                           <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Christmas Toys</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Christmas Themed Toys</li>
                              <li className="mb-3">Top Toys This Christmas</li>
                              <li className="mb-3">Gifts For Big Kids</li>
                            </ul>
                          </div>
                        </div>
                        <div id="4">
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 pb-2">Christmas Inspiration</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3">Christmas Decorating Ideas</li>
                              <li className="mb-3">Christmas Hosting</li>
                              <li className="mb-3">Stocking Filler Ideas</li>
                            </ul>
                          </div>
                          <div className="text-lg font-semibold border-b border-gray-300 mb-4 mt-5 pb-2">Christmas Clothing</div>
                          <div className="text-[15px]">
                            <ul>
                              <li className="mb-3"></li>
                              <li className="mb-3">Christmas Jumpers</li>
                              <li className="mb-3">Christmas Pyjamas & Nightwear</li>
                              <li className="mb-3">Christmas Socks</li>
                              <li className="mb-3">Christmas Tops & T-Shirts</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
    )
}