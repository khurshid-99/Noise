"use client";
import { DeleteIcon } from "@/client/libs/Icons";
import { CartImg1, GiftImg } from "@/Images";
import Image from "next/image";
import { useState } from "react";

const variants = [
  "Rose Gold Ceramic",
  "Frost Silver Ceramic",
  "Iconic Silver",
  "Rose Gold Link",
  "Iconic Rose Gold",
];

const AddToCart = () => {
  const [variant, setVariant] = useState(variants[0]);
  const [productCount, setProductCount] = useState<number>(1);
  const [isGift, setIsGift] = useState(false);

  return (
    <div className="p-10p  ">
      <div className="p-8p border border-gray-19 rounded-12p bg-white flex flex-col gap-10p ">
        {isGift && (
          <div className="w-full flex items-start justify-between gap-10p p-10p border border-gray-19 rounded-12p bg-white ">
            <div className="max-w-80p min-w-80p aspect-square ">
              <Image
                src={GiftImg}
                alt=""
                className="w-full aspect-square object-center object-contain "
              />
            </div>
            <div className=" ">
              <p className="text-14 text-black ">Noise Gift Wrap</p>
            </div>
            <div>
              <span className="text-14 text-black font-semibold text-end block ">
                ₹99.00
              </span>
              <div className="flex items-center gap-10p pt-10p ">
                <div className="w-50p px-10p py-3p bg-gray-21 border border-gray-19 rounded-12p ">
                  <input
                    type="number"
                    min={1}
                    value={1}
                    readOnly
                    className="
                w-full text-13 text-center font-semibold
                focus:outline-none
                [appearance:textfield]
                [&::-webkit-inner-spin-button]:appearance-none
                [&::-webkit-outer-spin-button]:appearance-none"
                  />
                </div>

                <button
                  onClick={() => setIsGift(false)}
                  className="cursor-pointer "
                >
                  <DeleteIcon />
                </button>
              </div>
            </div>
          </div>
        )}

        {/*  */}
        <div className=" rounded-12p border border-gray-19  ">
          <div className="flex items-center p-10p ">
            <div className="h-95p">
              <Image
                src={CartImg1}
                alt=""
                className="min-w-80p max-w-max w-80p h-95p object-center object-contain "
              />
            </div>
            {/*  */}
            <div className="px-10p min-w-146p ">
              <span className="text-14 text-black ">
                NoiseFit Diva Araya Smartwatch
              </span>
              <div className="mt-5p flex flex-wrap gap-5p">
                <span className="max-w-100p ">
                  <select
                    value={variant}
                    onChange={(e) => setVariant(e.target.value)}
                    className="mr-5p w-full cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap bg-gray-100 px-8p py-6p rounded-8p text-xs font-medium pointer-events-auto text-12 border focus:outline-none focus:border-[#007bff] focus:shadow-[0_0_0_2px_rgba(0,123,255,0.25)] "
                  >
                    {variants.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </span>
              </div>
            </div>
            {/*  */}
            <div className="flex flex-col items-end ">
              <span className="text-14 text-gray-20 line-through ">
                ₹9,999.00
              </span>
              <span className="text-14 text-black ">₹6,499.00</span>
              <span className="text-14 text-green-4 ">(35% OFF)</span>
              <div className="flex items-center gap-10p my-10p ">
                <div className="flex w-fit px-10p py-3p bg-gray-21 rounded-8p border border-gray-19 ">
                  <button
                    onClick={() =>
                      setProductCount((prev) => Math.max(prev - 1, 1))
                    }
                    className="text-13 text-black font-semibold px-5p border-r border-gray-19 cursor-pointer select-none "
                  >
                    -
                  </button>
                  <input
                    type="number"
                    inputMode="numeric"
                    min={1}
                    step={1}
                    value={productCount}
                    onChange={(e) => setProductCount(Number(e.target.value))}
                    className="w-30p px-5p text-13 text-black font-bold text-center
                        outline-none  [appearance:textfield]
                        [&::-webkit-inner-spin-button]:appearance-none
                        [&::-webkit-outer-spin-button]:appearance-none"
                  />
                  <button
                    onClick={() => setProductCount(productCount + 1)}
                    className="text-13 text-black font-semibold px-5p border-l border-gray-19 cursor-pointer"
                  >
                    +
                  </button>
                </div>
                {/*  */}
                <div>
                  <DeleteIcon />
                </div>
              </div>
            </div>
          </div>
          {/*  */}

          {!isGift && (
            <div className=" py-7p px-10p border-t border-gray-19 cursor-pointer ">
              <label
                htmlFor="gift-order"
                className="flex items-center gap-12p   "
              >
                <input
                  type="checkbox"
                  id="gift-order"
                  onChange={(e) => setIsGift(e.target.checked)}
                />
                <span>
                  <p className="text-15 select-none ">
                    Make it a gift order @ ₹99
                  </p>
                </span>
              </label>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AddToCart;
