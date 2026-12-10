"use client";

import { Collapse } from "@/client/components/collapse/Collapse";
import CollectionCart from "@/client/components/collectionCart/CollectionCart";
import Nav from "@/client/components/nav/Nav";
import { useAccordion } from "@/client/hooks/useAccordion";
import {
  FilterIcon,
  FilterIcon2,
  ShortArrowDown,
  ShortArrowRight,
} from "@/client/libs/Icons";
import Link from "next/link";
import { useState } from "react";

const Collection = () => {
  const { isOpen, toggle, activeKey } = useAccordion();
  const [shortBy, setShortBy] = useState(false);
  const [filterNav, setFilterNav] = useState(true);

  return (
    <main className="relative ">
      <Nav style="bg-black sticky top-0 " />
      {/*  */}
      <div className="px-45p pt-45p flex items-center gap-20p  ">
        <Link href={"/"} className="text-16 text-gray-5 ">
          Home
        </Link>
        <ShortArrowRight className="w-20p aspect-square text-gray-5 " />
        <Link href={"/collection"} className="text-16 text-black ">
          Collection
        </Link>
      </div>
      {/*  */}
      <div className="px-45p py-16p flex items-center justify-between sticky top-55p  z-999 bg-white ">
        <h1 className="text-30 text-black font-semibold ">Bestsellers</h1>

        <div className="flex items-center gap-45p ">
          <button
            onClick={() => setFilterNav(!filterNav)}
            className="flex items-center gap-16p cursor-pointer "
          >
            <span className="text-16 text-dark-1 font-semibold ">
              {filterNav ? "Hide Filters" : "Show Filters"}
            </span>
            {filterNav ? <FilterIcon /> : <FilterIcon2 />}
          </button>
          {/*  */}
          <div className=" relative">
            <button
              onClick={() => setShortBy(!shortBy)}
              className="text-16 text-dark-1 font-semibold flex items-center gap-12p cursor-pointer"
            >
              Short by
              <ShortArrowDown className="w-25p aspect-square " />
            </button>
            {/* Short By  */}
            <div
              className={`absolute top-36p right-0 w-210p bg-white text-end grid transition-all duration-300 ease-out
              ${shortBy ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0 pointer-events-none"}`}
              aria-hidden={!shortBy}
            >
              <ul className="overflow-hidden min-h-0 bg-white shadow-[0_0_7px_#72727236] rounded-12p px-16p py-24p flex flex-col gap-14p ">
                <li className="">
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Featured
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer ">
                    Most relevant
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Best selling
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Price, low to high
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Price, high to low
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Date, old to new
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end hover:text-black hover:font-semibold duration-300 cursor-pointer">
                    Date, new to old
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/*  */}
      <section
        className={` px-40p pb-40p flex items-start relative ${filterNav ? "gap-44p" : "gap-0"} `}
      >
        <aside
          className={`bg-white h-full sticky top-150p grid $ ${filterNav ? "w-[25%] grid-rows-[1fr] opacity-100" : "w-0 grid-rows-[0fr] opacity-0 pointer-events-none"} transition-all duration-300 ease-out`}
        >
          <div className="overflow-hidden ">
            <div className="pt-30p pb-21p pr-23p flex items-center justify-between ">
              <h4 className="text-24 text-black font-semibold ">Filters:</h4>
              <button className="text-18 text-gray-10 ">Clear all</button>
            </div>
            {/*  */}
            <div className="py-30p pr-30p border-b border-gray-5 ">
              <button
                onClick={() => toggle("Price")}
                className="w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium "
              >
                <span className="text-16 text-dark-1 font-semibold ">
                  price
                </span>{" "}
                <ShortArrowDown className="w-20p aspect-square " />
              </button>
              <Collapse isOpen={isOpen("Price")}>
                <div>
                  <div>
                    <input type="range" min={1500} max={10000} />
                  </div>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className=" border-b border-gray-5 ">
              <button
                onClick={() => toggle("Display Type")}
                className={` w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium  pt-30p pr-30p cursor-pointer ${activeKey === "Display Type" ? "py-30p" : "pb-30p"} `}
              >
                <span className="text-16 text-dark-1 font-semibold ">
                  Display Type
                </span>{" "}
                <ShortArrowDown
                  className={`w-20p aspect-square ${activeKey === "Display Type" ? "rotate-180" : "rotate-0"} duration-300 `}
                />
              </button>
              <Collapse isOpen={isOpen("Display Type")}>
                <div className={` pb-28p flex flex-col gap-16p pr-30p`}>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 uppercase ">
                        Amoled
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (10)
                    </span>
                  </div>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 uppercase ">
                        Lcd
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (10)
                    </span>
                  </div>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className=" border-b border-gray-5 ">
              <button
                onClick={() => toggle("Screen Size")}
                className={` w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium  pt-30p pr-30p cursor-pointer ${activeKey === "Screen Size" ? "py-30p" : "pb-30p"} `}
              >
                <span className="text-16 text-dark-1 font-semibold ">
                  Screen Size
                </span>{" "}
                <ShortArrowDown
                  className={`w-20p aspect-square ${activeKey === "Screen Size" ? "rotate-180" : "rotate-0"} duration-300 `}
                />
              </button>
              <Collapse isOpen={isOpen("Screen Size")}>
                <div className={` pb-28p flex flex-col gap-16p pr-30p`}>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 uppercase ">
                        1.1
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (10)
                    </span>
                  </div>
                  {/*  */}
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 uppercase ">
                        1.2
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (10)
                    </span>
                  </div>
                  {/*  */}
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 uppercase ">
                        1.3
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (10)
                    </span>
                  </div>
                  {/*  */}
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className=" border-b border-gray-5 ">
              <button
                onClick={() => toggle("AI")}
                className={` w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium  pt-30p pr-30p cursor-pointer ${activeKey === "AI" ? "py-30p" : "pb-30p"} `}
              >
                <span className="text-16 text-dark-1 font-semibold ">AI</span>{" "}
                <ShortArrowDown
                  className={`w-20p aspect-square ${activeKey === "AI" ? "rotate-180" : "rotate-0"} duration-300 `}
                />
              </button>
              <Collapse isOpen={isOpen("AI")}>
                <div className={` pb-28p flex flex-col gap-16p pr-30p`}>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 capitalize ">
                        Yes
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (1)
                    </span>
                  </div>
                  {/*  */}
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className=" border-b border-gray-5 ">
              <button
                onClick={() => toggle("Dial Shape")}
                className={` w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium  pt-30p pr-30p cursor-pointer ${activeKey === "Dial Shape" ? "py-30p" : "pb-30p"} `}
              >
                <span className="text-16 text-dark-1 font-semibold ">
                  Dial Shape
                </span>{" "}
                <ShortArrowDown
                  className={`w-20p aspect-square ${activeKey === "Dial Shape" ? "rotate-180" : "rotate-0"} duration-300 `}
                />
              </button>
              <Collapse isOpen={isOpen("Dial Shape")}>
                <div className={` pb-28p flex flex-col gap-16p pr-30p`}>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 capitalize ">
                        Rectangular
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (1)
                    </span>
                  </div>
                  {/*  */}
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="text-14 text-dark-16 capitalize ">
                        Round
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (1)
                    </span>
                  </div>
                  {/*  */}
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className=" border-b border-gray-5 ">
              <button
                onClick={() => toggle("Color")}
                className={` w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium  pt-30p pr-30p cursor-pointer ${activeKey === "Color" ? "py-30p" : "pb-30p"} `}
              >
                <span className="text-16 text-dark-1 font-semibold ">
                  Color
                </span>{" "}
                <ShortArrowDown
                  className={`w-20p aspect-square ${activeKey === "Color" ? "rotate-180" : "rotate-0"} duration-300 `}
                />
              </button>
              <Collapse isOpen={isOpen("Color")}>
                <div className={` pb-28p flex flex-col gap-16p pr-30p`}>
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="inline-block w-16p aspect-square rounded-50p bg-red-500 "></span>
                      <span className="text-14 text-dark-16 capitalize ">
                        red
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (1)
                    </span>
                  </div>
                  {/*  */}
                  <div className="flex items-center justify-between ">
                    <div className="flex items-center gap-10p ">
                      <input
                        type="checkbox"
                        name=""
                        id=""
                        className="w-15p aspect-square "
                      />
                      <span className="inline-block w-16p aspect-square rounded-50p bg-green-500 "></span>
                      <span className="text-14 text-dark-16 capitalize ">
                        green
                      </span>
                    </div>
                    <span className="text-12 text-gray-10 font-semibold ">
                      (1)
                    </span>
                  </div>
                  {/*  */}
                </div>
              </Collapse>
            </div>
            {/*  */}
          </div>
        </aside>
        {/*  */}
        <aside className={`${filterNav ? "w-[75%]" : "w-full "} bg-white `}>
          <div className="grid grid-cols-[repeat(auto-fill,minmax(435px,1fr))] gap-16p justify-between overflow-hidden bg-white ">
            <CollectionCart />
            <CollectionCart />
            <CollectionCart />
            <CollectionCart />
            <CollectionCart />
            <CollectionCart />
          </div>
        </aside>
      </section>
    </main>
  );
};

export default Collection;
