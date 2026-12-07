"use client";

import {
  CloseIcon,
  GiftIcon,
  GoKwikLogo,
  MilestoneIcon,
  PaymentIconsGroup,
  RupyIcon,
  ShortArrowDown,
  ShortArrowRight,
} from "@/client/libs/Icons";
import { CartImg1, CartImg2, Secrutiy } from "@/Images";
import Image from "next/image";
import { useState } from "react";
import AddToCart from "../addToCart/AddToCart";

interface ICartProps {
  isCart: boolean;
  setIsCart: React.Dispatch<React.SetStateAction<boolean>>;
}

const variants = [
  "Rose Gold Ceramic",
  "Frost Silver Ceramic",
  "Iconic Silver",
  "Rose Gold Link",
  "Iconic Rose Gold",
];

const Cart = ({ isCart, setIsCart }: ICartProps) => {
  const [variant, setVariant] = useState(variants[0]);
  const [isActiveCoupone, setIsActiveCoupone] = useState(true);

  return (
    <div className="absolute top-0 right-0 w-full h-screen bg-black-2 flex items-center justify-between ">
      <div className="w-full h-full "></div>
      <div className="min-w-400p max-w-400p h-full bg-gray-16 rounded-tl-16p rounded-bl-16p  ">
        {/*  */}
        <div className="p-16p bg-gray-16  flex items-center justify-between rounded-tl-12p ">
          <p className="text-16 text-black font-bold ">
            <span>Your Cart (2 items)</span>
          </p>
          <button
            onClick={() => setIsCart(!isCart)}
            className="cursor-pointer "
          >
            <CloseIcon />
          </button>
        </div>
        {/*  */}

        <div className="overflow-y-auto overflow-hidden h-[72%] ">
          <div className="p-7p h-86p bg-white flex flex-col justify-center gap-6p">
            <p className="text-14 text-black font-semibold text-center ">
              Add 1 more product to get 10% off
            </p>
            <div className="w-[90%] relative h-50p flex items-center ">
              <div className="w-full ">
                <div className="relative rounded-50p overflow-hidden  ">
                  <span className="block w-full h-5p bg-gray-17  "></span>
                  <span className="absolute z-9999 top-0 left-0 w-1/2 h-5p bg-black "></span>
                </div>
                {/*  */}
              </div>
              {/*  */}
              <div className="absolute -top-5p right-0 w-full flex items-center justify-between z-9999 ">
                <div />
                <div className="flex flex-col items-center gap-px ">
                  <span className="text-12 text-dark-12 ">2 Items</span>
                  <div className="w-20p aspect-square rounded-50p border border-gray-18 flex items-center justify-center bg-white ">
                    <MilestoneIcon />
                  </div>
                  <span className="text-12 text-dark-12 ">10% off</span>
                </div>
                <div className="relative flex flex-col items-center gap-px -right-9 ">
                  <span className="text-12 text-dark-12 ">2 Items</span>
                  <div className="w-20p aspect-square rounded-50p border border-gray-18 flex items-center justify-center bg-white ">
                    <MilestoneIcon />
                  </div>
                  <span className="text-12 text-dark-12 ">10% off</span>
                </div>
              </div>
              {/*  */}
            </div>
          </div>
          {/*  */}
          <AddToCart />
          {/*  */}
          <div className="m-10p p-12p border border-gray-19 rounded-12p bg-white ">
            <p className="text-14 text-black font-semibold">
              Device Protection
            </p>
            <div className="flex items-center gap-12p pt-8p ">
              <div className="w-55p min-w-55p ">
                <Image src={Secrutiy} alt="" className="w-55p aspect-square " />
              </div>
              {/*  */}
              <div className="flex flex-col gap-4p ">
                <span className="text-13 text-black font-medium ">
                  Add 1-Year Accidental & Liquid Damage Protection
                </span>
                <span className="text-13 text-black font-bold ">₹349</span>
              </div>
              <button className="px-16p py-8p border border-black rounded-8p text-13 text-black font-semibold ">
                +Add
              </button>
            </div>
          </div>
          {/*  */}
          <div className="mx-10p mb-10p  bg-white border border-gray-19 rounded-12p  ">
            <div className="p-10p">
              <button
                onClick={() => setIsActiveCoupone(!isActiveCoupone)}
                className="flex items-center gap-4p text-12 text-black font-semibold "
              >
                Enter coupone code{" "}
                <span
                  className={`${isActiveCoupone ? "rotate-180 " : " rotate-0"} duration-300 `}
                >
                  <ShortArrowDown className="w-14p aspect-square  " />
                </span>
              </button>
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isActiveCoupone
                    ? "grid-rows-[1fr] opacity-100"
                    : "grid-rows-[0fr] opacity-0"
                } `}
              >
                <div className="overflow-hidden">
                  <div className="flex items-center gap-8p pt-8p ">
                    <input
                      type="text"
                      name=""
                      id=""
                      placeholder="Enter coupon code"
                      className="w-full px-12p py-7p border border-gray-19 border-dashed text-16 text-black outline-none rounded-8p "
                    />
                    <button className="bg-gray-22 px-18p py-11p text-12 text-white font-semibold rounded-8p ">
                      Apply
                    </button>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
            <button className="w-full flex items-center justify-between gap-10p border-t border-gray-19 p-10p ">
              <div className="flex items-center gap-15p ">
                <div className="w-30p aspect-square rounded-8p bg-gray-17 flex items-center justify-center ">
                  <GiftIcon />
                </div>
                <div className="flex flex-col items-start gap-px ">
                  <span className="text-13 text-dark-13 font-bold ">
                    View all offers
                  </span>
                  <span className="text-11 text-gray-9 ">
                    Coupons · Payment Offers · EMI
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-10p ">
                <div className="text-10 text-white bg-black px-8p py-2p rounded-50p ">
                  31
                </div>
                <div>
                  <ShortArrowRight className="w-16p aspect-square " />
                </div>
              </div>
            </button>
          </div>
          {/*  */}
          <div className="m-10p p-10p bg-white rounded-12p border border-gray-19 ">
            <p className="text-16 text-black font-bold pb-10p ">
              Deals unlocked for you
            </p>
            <div>
              <div className="w-210p aspect-210/125 flex items-center justify-between gap-10p p-8p bg-white border border-gray-19 rounded-12p ">
                <button className="max-w-80p min-w-80p aspect-square ">
                  <Image
                    src={CartImg2}
                    alt=""
                    className="w-full aspect-square object-center object-contain "
                  />
                </button>
                <div>
                  <p className="text-14 text-dark-14 text-ellipsis  ">
                    Noise 18 MM Glossy Metal
                  </p>
                  <p className="text-14 text-black font-bold mt-8p ">
                    ₹1,499.00
                  </p>
                  <button className="text-13 text-black border border-black rounded-8p px-25p py-2p mt-4p ">
                    + Add
                  </button>
                </div>
              </div>
            </div>
          </div>
          {/*  */}
          <div className="m-10p p-10p bg-white border border-gray-19 rounded-12p  ">
            <div className="border border-gray-19 rounded-12p p-10p flex items-center gap-12p ">
              <div className="min-w-110p max-w-110p aspect-square rounded-8p bg-gray-21 p-4p ">
                <Image src={CartImg1} alt="" />
              </div>
              {/*  */}
              <div className="w-full ">
                <p className="text-14 text-black font-medium ">Noise Buds X2</p>
                <span className="text-12 text-black ">
                  140H Playtime • ANC upto 32dB
                </span>
                <div className=" flex items-start gap-8p mb-8p">
                  <span className="text-14 text-black font-bold ">₹1,399</span>
                  <span className="text-16 text-gray-20 font-bold line-through ">
                    ₹4,499
                  </span>
                  <span className="bg-green-5 text-11 text-black font-semibold px-9p py-2p rounded-6p ">
                    69% OFF
                  </span>
                </div>

                {/*  */}
                <select
                  value={variant}
                  onChange={(e) => setVariant(e.target.value)}
                  className="mr-5p w-full cursor-pointer overflow-hidden text-ellipsis whitespace-nowrap bg-gray-100 px-8p py-7p rounded-8p text-xs font-medium pointer-events-auto text-12 border focus:outline-none mb-10p  "
                >
                  {variants.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
                {/*  */}
                <button className="w-full text-13 text-black p-7p border border-black rounded-6p ">
                  + Add
                </button>
              </div>
            </div>
          </div>
        </div>
        {/*  */}
        <footer className="w-full h-42 bg-white rounded-12p px-20p pt-10p pb-5p ">
          <div className="flex items-center justify-between py-5p ">
            <div className="flex items-center gap-4p ">
              <RupyIcon />
              <span className="text-16 text-black font-semibold ">
                Estimated Total
              </span>
            </div>
            <div>
              <span className="text-14 text-gray-20 font-semibold line-through ">
                ₹9,999.00
              </span>
              <span className="text-18 text-black font-semibold ">
                ₹6,499.00
              </span>
              <span className="text-12 text-green-4 block text-end font-medium ">
                (35% OFF)
              </span>
            </div>
          </div>
          {/*  */}
          <div className="bg-black rounded-12p flex items-center justify-between p-10p ">
            <div>
              <span className="text-18 text-white font-bold ">Checkout</span>
              <span className="text-10 text-white block ">
                Combine Noise Cash at next step
              </span>
            </div>
            <div>
              <PaymentIconsGroup />
            </div>
          </div>
          <div className="py-4p ">
            <p className="text-16 text-dark-15 text-center ">
              &#34;Additional Discount on prepaid orders&#34;
            </p>
          </div>
          <div className="flex items-center justify-center gap-4 pb-5p ">
            <span className="text-8 text-gray-8 ">Powered by</span>
            <GoKwikLogo />
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Cart;
