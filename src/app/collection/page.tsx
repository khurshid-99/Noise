"use client";

import { Collapse } from "@/client/components/collapse/Collapse";
import CollectionCart from "@/client/components/collectionCart/CollectionCart";
import Nav from "@/client/components/nav/Nav";
import { useAccordion } from "@/client/hooks/useAccordion";
import {
  FilterIcon,
  ShortArrowDown,
  ShortArrowRight,
} from "@/client/libs/Icons";
import Link from "next/link";

const Collection = () => {
  const { isOpen, toggle, activeKey } = useAccordion();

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
          <div className="flex items-center gap-16p ">
            <p className="text-16 text-dark-1 font-semibold ">Hide Filters</p>
            <FilterIcon />
          </div>
          {/*  */}
          <div className="flex items-center gap-12p relative ">
            <p className="text-16 text-dark-1 font-semibold ">Short by</p>
            <ShortArrowDown className="w-25p aspect-square " />
            {/* Short By  */}
            <div className="absolute top-36p right-0 bg-white w-210p text-end  ">
              <ul className="bg-white shadow-[0_0_7px_#72727236] rounded-12p px-16p py-24p flex flex-col gap-14p ">
                <li>
                  <button className="text-16 text-black font-normal text-end ">
                    Featured
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Most relevant
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Best selling
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Price, low to high
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Price, high to low
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Date, old to new
                  </button>
                </li>
                <li>
                  <button className="text-16 text-black font-normal text-end">
                    Date, new to old
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      {/*  */}
      <section className="px-40p pb-40p flex items-start gap-44p relative ">
        <aside className="w-[25%] bg-white h-screen sticky top-130p ">
          <div className="pt-30p pb-21p pr-23p flex items-center justify-between ">
            <h4 className="text-24 text-black font-semibold ">Filters:</h4>
            <button className="text-18 text-gray-10 ">Clear all</button>
          </div>

          <div className="py-30p pr-30p border-b border-gray-5 ">
            <button
              onClick={() => toggle("Price")}
              className="w-full flex items-center justify-between text-16 text-dark-1 capitalize font-medium "
            >
              <span>price</span>{" "}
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
        </aside>
        <aside className="w-[75%] bg-white">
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
