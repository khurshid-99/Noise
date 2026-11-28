"use client";
import AccordionItem from "@/client/components/AccordionItem";
import CloserLookCart from "@/client/components/closerLookCart/CloserLookCart";
import { Collapse } from "@/client/components/collapse/Collapse";
import {
  BannerLogo,
  ReplacementIcon,
  SecurePaymentIcon,
  ShortArrowDown,
  ShortArrowRight,
  Sparkling,
  Star,
  WarrantyIcon,
} from "@/client/components/Icons";
import MediaCart from "@/client/components/mediaCart/MediaCart";
import RipSuggestionCart from "@/client/components/ripSuggestionCart/RipSuggestionCart";
import { useAccordion } from "@/client/hooks/useAccordion";
import {
  OfferLogo,
  RepBanner1,
  RepBanner2,
  RepBanner3,
  RepBanner4,
  RepBanner5,
  RepBanner6,
  RepCategory1,
  RepDisProImg1,
  RepDisProImg2,
  RepDisProImg3,
  RepDisProImg4,
  RepDisProImg5,
  RepVideoTheme1,
  RepVideoTheme2,
  RepVideoTheme3,
  RepVideoTheme4,
} from "@/Images";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
import type { Swiper as SwiperType } from "swiper";
// Import Swiper styles
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

// import required modules
import { Autoplay, FreeMode, Navigation, Thumbs } from "swiper/modules";

const CloserLookData = [
  {
    name: "What's in the box 👀",
    img: RepVideoTheme1,
    video: "/rep/rep_video1.mp4",
  },
  {
    name: "Get hyrox ready!",
    img: RepVideoTheme2,
    video: "/rep/rep_video2.mp4",
  },
  {
    name: "Track smarter!",
    img: RepVideoTheme3,
    video: "/rep/rep_video3.mp4",
  },
  {
    name: "Your next fitness partner",
    img: RepVideoTheme4,
    video: "/rep/rep_video4.mp4",
  },
];

export default function Rep() {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [specifications, setSpecifications] = useState<number | null>(null);
  const [show, setShow] = useState(false);
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

  const { activeKey, toggle, isOpen } = useAccordion();

  const HandleSpecifications = (index: number) => {
    setSpecifications((prev) => (prev === index ? null : index));
  };

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > 600);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main>
      <section className="w-full grid grid-cols-[1090px_820px] grid-flow-col relative ">
        <div className="sticky top-0 w-1090p h-screen bg-white">
          <div className="flex items-center justify-between py-100p pl-50p pr-162p">
            {/* thumbnails */}
            <div className="w-64p h-650p">
              <Swiper
                onSwiper={setThumbsSwiper}
                direction="vertical"
                spaceBetween={10}
                slidesPerView="auto"
                freeMode
                watchSlidesProgress
                modules={[FreeMode, Navigation, Thumbs]}
                className="mySwiper h-full"
              >
                {[
                  RepDisProImg1,
                  RepDisProImg2,
                  RepDisProImg3,
                  RepDisProImg4,
                  RepDisProImg5,
                ].map((img, i) => (
                  <SwiperSlide
                    key={i}
                    className="group h-auto! w-fit! cursor-pointer"
                  >
                    <div
                      className="p-4p border-2 border-transparent rounded-8p opacity-60 transition
                          group-[.swiper-slide-thumb-active]:border-black
                          group-[.swiper-slide-thumb-active]:opacity-100"
                    >
                      <Image
                        src={img}
                        alt=""
                        className="w-50p aspect-square rounded-6p"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            {/* main image */}
            <div className="aspect-square w-650p  ">
              <Swiper
                style={
                  {
                    "--swiper-navigation-color": "#fff",
                    "--swiper-pagination-color": "#fff",
                  } as React.CSSProperties
                }
                spaceBetween={20}
                slidesPerView={1}
                loop
                speed={2000}
                autoplay={{ delay: 3000, disableOnInteraction: false }}
                thumbs={{
                  swiper:
                    thumbsSwiper && !thumbsSwiper.destroyed
                      ? thumbsSwiper
                      : null,
                }}
                modules={[FreeMode, Navigation, Thumbs, Autoplay]}
                className="mySwiper2"
              >
                {[
                  RepDisProImg1,
                  RepDisProImg2,
                  RepDisProImg3,
                  RepDisProImg4,
                  RepDisProImg5,
                ].map((img, i) => (
                  <SwiperSlide key={i}>
                    <div className="w-650p aspect-square">
                      <Image
                        src={img}
                        alt=""
                        className="w-full object-cover object-center rounded-12p"
                      />
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>
          </div>
        </div>
        <div className=" bg-white px-23p py-35p flex flex-col gap-36p ">
          <div>
            <div className="flex items-center justify-between ">
              <h1 className="text-32 text-black font-Inter font-bold ">
                REP - 24x7 Fitness Tracker
              </h1>
              <div className="flex items-center gap-4p px-8p py-4p rounded-8p border border-gray-7 text-11 text-dark-7 ">
                <Star />
                <span>4.7 (410)</span>
              </div>
            </div>
            {/*  */}
            <div>
              <p className="text-14 text-gray-8 font-normal ">
                Sleep, Recovery & Effort Scores, 27g, 5 ATM, 10 day battery
              </p>
            </div>
            {/*  */}
            <div className="flex items-center gap-6p ">
              <h2 className="text-18 text-dark-7 font-bold ">₹9,999</h2>
              <span className="text-12 text-gray-9 line-through ">₹10,999</span>
              <span className="text-12 text-black font-bold px-10p py-5p rounded-50p flex items-center gap-6p tracking-widest bg-[linear-gradient(90.65deg,#a08048_-58.46%,#f5d196_-8.25%,#ffe4b7_59.54%,#e3bf85_114.27%,#9e7d46_148.05%)] ">
                9% <span className="uppercase text-inherit ">off</span>
              </span>
              <span className="text-10 text-gray-8 ">
                (MRP Inclusive of all taxes)
              </span>
            </div>
            <div className="flex items-center justify-between gap-8p p-10p mt-12p border border-black-3 rounded-12p bg-[linear-gradient(90deg,color-mix(in_srgb,var(--color-gold-8)_0%,transparent)_-57.11%,var(--color-gold-9)_292.65%),linear-gradient(0deg,var(--color-white),var(--color-white))] ">
              <div className="w-full flex items-center gap-8p ">
                <div className="w-32p aspect-square rounded-6p bg-[radial-gradient(circle_at_50%_50%,var(--color-gold-1)_0,var(--color-gold-2))] ">
                  <Image src={OfferLogo} alt="" />
                </div>
                <span className="text-12 text-dark-7 ">
                  Get it for ₹8,999 at checkout
                </span>
              </div>
              {/*  */}
              <div className=" flex items-center gap-4p text-black-2 ">
                <span className="text-10 text-black font-bold text-nowrap px-8p py-4p rounded-6p bg-[linear-gradient(90.65deg,var(--color-gold-3)_-58.46%,var(--color-gold-4)_-8.25%,var(--color-gold-5)_59.54%,var(--color-gold-6)_114.27%,var(--color-gold-7)_148.05%)]">
                  Extra ₹1,000 off
                </span>
                <ShortArrowRight className="w-18p aspect-square " />
              </div>
            </div>
            {/*  */}
            <div className="flex items-center justify-between p-10p rounded-12p border border-black-3 mt-12p bg-[linear-gradient(90deg,var(--color-white)_43.785%,var(--color-green-3))] ">
              <div className="flex flex-col justify-start gap-4p ">
                <p className="text-12 text-dark-7 ">
                  No Cost EMI available at checkout
                </p>
                <span className="text-12 text-gray-9 ">3/6 Month options</span>
              </div>
              <span className="text-11 text-white font-black py-4p px-12p rounded-6p bg-green-2 ">
                EMI
              </span>
            </div>
            {/*  */}
            <div className="flex items-center gap-4p p-10p mt-12p ">
              <Sparkling className="text-22 aspect-square text-gray-9 font-black " />
              <p className="text-dark-8 text-12 font-medium ">
                Earn{" "}
                <span className="text-green-2 font-bold ">499 Noise Cash</span>{" "}
                on this purchase
              </p>
            </div>
          </div>
          {/*  */}
          <div className="flex flex-col gap-12p ">
            <p className="text-14 text-gray-9  ">Models</p>
            <div className="flex items-center gap-12p ">
              <button className="text-12 text-white font-semibold bg-dark-9 px-19p py-12p rounded-8p  ">
                REP
              </button>
              <button className="text-12 text-white font-semibold bg-dark-9 px-19p py-12p rounded-8p  ">
                REP & Strap Combo
              </button>
              <button className="text-12 text-dark-10 font-semibold bg-light-gray px-19p py-12p rounded-8p  ">
                Only Stra
              </button>
            </div>
          </div>
          {/*  */}
          <div className="flex flex-col gap-14p ">
            <p className="text-14 text-gray-8 font-semibold  ">
              Colour : <span className="text-dark-1 ">Classic Black</span>
            </p>
            {/*  */}
            <div className="flex items-center gap-12p ">
              <div className="flex flex-col gap-12p ">
                <div className="w-fit p-8p rounded-12p border border-black bg-white flex flex-col items-center gap-4p ">
                  <div className="w-67p aspect-square ">
                    <Image
                      src={RepCategory1}
                      alt=""
                      className="w-full aspect-auto object-cover object-center "
                    />
                  </div>
                  {/*  */}
                  <div className="flex flex-col justify-start ">
                    <span className="text-14 text-dark-1 font-semibold">
                      ₹9,999
                    </span>
                    <span className="text-11 text-gray-10 line-through ">
                      ₹10,999{" "}
                    </span>
                  </div>
                </div>
                {/*  */}
                <div className="">
                  <span className="text-10 text-gold-10 px-16p py-4p rounded-50p bg-[linear-gradient(90deg,var(--color-gold-3)_-58.46%,var(--color-gold-4)_-8.25%,var(--color-gold-5)_59.54%,var(--color-gold-6)_114.27%,var(--color-gold-7)_148.05%)] ">
                    Selling fast
                  </span>
                </div>
              </div>
              {/*  */}
              <div className="flex flex-col gap-12p ">
                <div className="w-fit p-8p rounded-12p border border-black bg-white flex flex-col items-center gap-4p ">
                  <div className="w-67p aspect-square ">
                    <Image
                      src={RepCategory1}
                      alt=""
                      className="w-full aspect-auto object-cover object-center "
                    />
                  </div>
                  {/*  */}
                  <div className="flex flex-col justify-start ">
                    <span className="text-14 text-dark-1 font-semibold">
                      ₹9,999
                    </span>
                    <span className="text-11 text-gray-10 line-through ">
                      ₹10,999{" "}
                    </span>
                  </div>
                </div>
                {/*  */}
                <div className="">
                  <span className="text-10 text-gold-10 px-16p py-4p rounded-50p bg-[linear-gradient(90deg,var(--color-gold-3)_-58.46%,var(--color-gold-4)_-8.25%,var(--color-gold-5)_59.54%,var(--color-gold-6)_114.27%,var(--color-gold-7)_148.05%)] ">
                    Selling fast
                  </span>
                </div>
              </div>
              {/*  */}
            </div>
          </div>
          {/*  */}
          <div className="flex flex-col gap-12p ">
            <div className="flex items-center justify-between ">
              <p className="text-14 text-gray-9 font-semibold ">
                Personalisation
              </p>
              <button className="text-12 text-gray-8 underline font-semibold ">
                Learn more
              </button>
            </div>
            <div className="px-8p py-16p rounded-8p border border-black bg-[linear-gradient(90deg,var(--color-white)_43.785%,var(--color-gold-11)_100%)] ">
              <form action="" className="flex items-center gap-11p ">
                <label className="relative flex items-center cursor-pointer ">
                  <input type="checkbox" className="peer sr-only " />

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="25"
                    viewBox="0 0 24 25"
                    fill="none"
                    className="w-20p h-20p scale-180 opacity-0 peer-checked:opacity-100 transition-opacity "
                  >
                    <rect
                      x="5.64062"
                      y="6.14844"
                      width="12.7143"
                      height="12.7143"
                      rx="2.92857"
                      stroke="#171717"
                      fill="#171717"
                    />
                    <path
                      d="M8.04492 12.5002L10.5412 14.9965L15.9569 10.0039"
                      stroke="#F7F7F7"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="w-20p aspect-square absolute inset-0 rounded-6p border border-gray-12 peer-checked:opacity-0 pointer-events-none" />
                </label>
                <span className="text-14 text-dark-7 ">
                  Make it a gift order @ ₹99
                </span>
              </form>
            </div>
          </div>
          {/*  */}
          <div className="w-full flex flex-col gap-12p ">
            <div className="flex items-center justify-between ">
              <p className="text-14 text-gray-9 font-semibold ">
                Device Protection
              </p>
              <button className="text-12 text-gray-9 font-semibold ">
                Learn more
              </button>
            </div>
            {/*  */}
            <div className="w-full px-8p py-16p rounded-8p border border-black flex items-center justify-between  bg-[linear-gradient(90deg,var(--color-white)_43.785%,var(--color-green-3)_100%)] ">
              <form action="" className="w-full flex items-center gap-12p ">
                <label className="relative flex items-center cursor-pointer ">
                  <input type="checkbox" className="peer sr-only " />

                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    width="24"
                    height="25"
                    viewBox="0 0 24 25"
                    fill="none"
                    className="w-20p h-20p scale-180 opacity-0 peer-checked:opacity-100 transition-opacity "
                  >
                    <rect
                      x="5.64062"
                      y="6.14844"
                      width="12.7143"
                      height="12.7143"
                      rx="2.92857"
                      stroke="#171717"
                      fill="#171717"
                    />
                    <path
                      d="M8.04492 12.5002L10.5412 14.9965L15.9569 10.0039"
                      stroke="#F7F7F7"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>

                  <span className="w-20p aspect-square absolute inset-0 rounded-6p border border-gray-12 peer-checked:opacity-0 pointer-events-none" />
                </label>
                <span className="text-14 text-dark-7 ">
                  Add 1-Year Accidental & Liquid Damage Protection @{" "}
                </span>
              </form>
              <span>
                <ShortArrowDown className="w-20p aspect-square " />
              </span>
            </div>
          </div>
          {/*  */}
          <div className="flex items-center gap-16p ">
            <button className="w-1/2 bg-white rounded-50p border border-black py-13p px-22p flex flex-col gap-4p ">
              <span className="text-14 text-black font-bold ">Add to Cart</span>
              <span className="text-8 text-black font-thin ">
                % Additional offers
              </span>
            </button>
            <button className="w-1/2 bg-black rounded-50p border border-black py-13p px-22p flex flex-col gap-4p ">
              <span className="text-14 text-white font-bold ">Buy Now</span>
              <span className="text-8 text-white  font-thin ">
                ⚡Faster Checkout
              </span>
            </button>
          </div>
          {/*  */}
          <div>
            <p className="text-14 text-gray-9 p-10p ">Check delivery date</p>
            <div className="flex items-center justify-between pl-18p pr-8p border border-black-4 rounded-8p py-5p ">
              <input
                type="text"
                name=""
                id=""
                placeholder="Enter pincode for delivery date"
                className="w-full h-full text-13 text-black placeholder:text-black-4 outline-none "
              />
              <button className="px-18p py-10p rounded-8p text-13 text-white bg-dark-7 cursor-pointer ">
                Check
              </button>
            </div>
          </div>
          {/*  */}
          <div>
            <div className="w-365p aspect-365/95 p-20p flex items-center gap-16p border border-black-3 rounded-12p   ">
              <div>
                <BannerLogo className="w-55p aspect-square " />
              </div>
              <div>
                <h2 className="text-14 text-dark-7 font-semibold ">
                  Buy
                  <span> & get </span>
                  <span>10%</span>
                  off
                </h2>
                <span className="text-12 text-black-5 text-wrap ">
                  Add any 2 products and get 10% off
                </span>
              </div>
            </div>
          </div>
          {/*  */}
          <div className="flex flex-col gap-12p ">
            <div className="px-16p  border border-gray-14 rounded-12p">
              <button
                onClick={() => toggle("Description")}
                className="w-full flex items-center justify-between text-14 text-dark-1 font-semibold py-18p bg-white cursor-pointer "
              >
                <span>Description</span>
                <span
                  className={`duration-300 ${activeKey === "Description" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("Description")}>
                <div className="pb-16p ">
                  <p className=" text-14 text-gray-8 ">
                    Your body sends signals all day, whether you&lsquo;re paying
                    attention or not. The Noise REP Band reads them
                    continuously, turning sleep, recovery, and strain into a
                    clear signal on how hard to push. At 27g with a 10-day
                    battery, it stays on through training, travel, and sleep. No
                    screen. No subscription. Just your data, yours from day 1.
                    Better performance starts now.
                  </p>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="px-16p  border border-gray-14 rounded-12p">
              <button
                onClick={() => toggle("Key Features")}
                className="w-full flex items-center justify-between text-14 text-dark-1 font-semibold py-18p bg-white cursor-pointer "
              >
                <span>Key Features</span>
                <span
                  className={` duration-300 ${isOpen("Key Features") ? "rotate-180 " : "rotate-0"} `}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("Key Features")}>
                <div className="pb-16p ">
                  <ul className="pl-20p list-disc marker:text-black marker:tabular-nums flex flex-col gap-4p ">
                    <li
                      className="
                        text-14 text-black "
                    >
                      <strong>Sleep, Recovery, Effort: </strong>
                      Three scores, tracked daily. Sleep tells you how you
                      rested. Recovery tells you how ready you are. Effort tells
                      you how hard you worked.
                    </li>
                    <li className="text-14 text-black ">
                      <strong>Up to 10 days of Battery Life: </strong>
                      One charge lasts up to 10 days, through training, travel,
                      and every night of sleep tracking. No mid-week charging
                      required.
                    </li>
                    <li className="text-14 text-black ">
                      <strong>Reference-Grade Sensors:</strong>
                      Calibrated across Indian skin tones, built to read your
                      body&rsquo;s signals accurately, day and night.
                    </li>
                    <li className="text-14 text-black ">
                      <strong>20+ workout modes : </strong>
                      Supports 20+ workout modes, with Auto-Workout Detection
                      available for Walking, Running, Cycling, Elliptical and
                      Rowing.
                    </li>
                    <li className="text-14 text-black ">
                      <strong>No Subscription, No Screen: </strong>
                      Every score, every insight, unlocked from day one. No
                      monthly fee. No display to distract you from the work.
                    </li>
                    <li className="text-14 text-black ">
                      <strong>27g, 5ATM Water Resistant:</strong>
                      Light enough to sit comfortably on your wrist. Rated for
                      the pool, the shower, and everything in between.
                    </li>
                  </ul>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="px-16p  border border-gray-14 rounded-12p">
              <button
                onClick={() => toggle("Specifications")}
                className="w-full flex items-center justify-between text-14 text-dark-1 font-semibold py-18p bg-white cursor-pointer "
              >
                <span>Specifications</span>
                <span
                  className={` duration-300 ${isOpen("Specifications") ? "rotate-180 " : "rotate-0"} `}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("Specifications")}>
                <div className="pb-16p  ">
                  <ul className="pl-20p list-disc marker:text-black marker:tabular-nums flex flex-col gap-4p ">
                    <li className="text-14 text-black ">
                      Battery Life: Up to 10 days per charge
                    </li>
                    <li className="text-14 text-black ">
                      Charging Type: Magnetic charging dock
                    </li>
                    <li className="text-14 text-black ">
                      Subscription Required: No
                    </li>
                    <li className="text-14 text-black ">
                      Sensor Array: PPG optical sensor + IMU (accelerometer +
                      gyroscope)
                    </li>
                    <li className="text-14 text-black ">
                      Score System: Sleep, Recovery, Effort
                    </li>
                  </ul>
                </div>
              </Collapse>
            </div>
            {/*  */}
          </div>
          {/*  */}
          <div className="grid grid-cols-[repeat(auto-fit,minmax(186px,1fr))] justify-center ">
            <div className="flex flex-col items-center gap-20p ">
              <ReplacementIcon className="w-36p aspect-square " />

              <p className="text-14 text-dark-11 font-bold text-center ">
                7 day <br /> replacement
              </p>
            </div>
            <div className="flex flex-col items-center gap-20p ">
              <WarrantyIcon className="w-36p aspect-square " />
              <p className="text-14 text-dark-11 font-bold text-center ">
                1 year <br />
                warranty
              </p>
            </div>
            <div className="flex flex-col items-center gap-20p ">
              <SecurePaymentIcon className="w-36p aspect-square " />
              <p className="text-14 text-dark-11 font-bold text-center ">
                Secure <br />
                payment
              </p>
            </div>
          </div>
          {/*  */}
          <div>
            <p className="text-16 text-gray-8 font-medium ">Recently viewed</p>
            <div className="flex items-center gap-8p ">
              <RipSuggestionCart />
              <RipSuggestionCart />
              <RipSuggestionCart />
            </div>
          </div>
        </div>
      </section>
      {/*  */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-50 bg-white border-t border-gray-1 transition-transform duration-300 ${
          show ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="flex items-center justify-between py-20p px-60p ">
          <div className="flex items-center gap-20p ">
            <h4 className="text-24 text-black capitalize font-bold ">
              REP - 24x7 Fitness Tracker
            </h4>
            <button className="flex items-center gap-8p text-16 text-black ">
              Classic Black <ShortArrowDown className="w-20p aspect-square " />
            </button>
          </div>
          <div className="flex items-center gap-20p border-l border-gray-1 px-24p ">
            <div className="flex items-center gap-10p ">
              <h4 className="text-24 text-black font-black ">₹9,999</h4>
              <del className="text-20 text-gray-10  ">₹10,999</del>
            </div>
            <button className="text-16 text-white bg-black font-semibold capitalize px-40p py-15p rounded-50p  ">
              Buy now
            </button>
          </div>
        </div>
      </div>
      {/*  */}
      <div className="sticky top-0 p-15p z-999 bg-white ">
        <ul className="flex items-center gap-80p ">
          <li
            className="relative text-20 text-dark-12 font-bold 
              before:content-['']
              before:absolute
              before:top-full
              before:left-1/2
              before:w-full
              before:h-4p
              before:pointer-events-none
              before:border-b
              before:border-transparent
              before:-translate-x-1/2
              before:[background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,#a0804880_-4.91%,#f5d19680_21.21%,#e3bf8580_84.94%,#9e7d4680_102.51%)_border-box]
            "
          >
            Overview
          </li>
          <li
            className="relative text-20 text-dark-12 font-bold 
              before:content-['']
              before:absolute
              before:top-full
              before:left-1/2
              before:w-full
              before:h-4p
              before:pointer-events-none
              before:border-b
              before:border-transparent
              before:-translate-x-1/2
              before:[background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,#a0804880_-4.91%,#f5d19680_21.21%,#e3bf8580_84.94%,#9e7d4680_102.51%)_border-box]
            "
          >
            Specs
          </li>
          <li
            className="relative text-20 text-dark-12 font-bold 
              before:content-['']
              before:absolute
              before:top-full
              before:left-1/2
              before:w-full
              before:h-4p
              before:pointer-events-none
              before:border-b
              before:border-transparent
              before:-translate-x-1/2
              before:[background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,#a0804880_-4.91%,#f5d19680_21.21%,#e3bf8580_84.94%,#9e7d4680_102.51%)_border-box]
            "
          >
            Review
          </li>
          <li
            className="relative text-20 text-dark-12 font-bold 
              before:content-['']
              before:absolute
              before:top-full
              before:left-1/2
              before:w-full
              before:h-4p
              before:pointer-events-none
              before:border-b
              before:border-transparent
              before:-translate-x-1/2
              before:[background:linear-gradient(#fff,#fff)_padding-box,linear-gradient(90deg,#a0804880_-4.91%,#f5d19680_21.21%,#e3bf8580_84.94%,#9e7d4680_102.51%)_border-box]
            "
          >
            FAQ
          </li>
        </ul>
      </div>
      {/*  */}
      <section className="relative ">
        {/*  */}
        <div className="bg-black pt-60p pb-40p ">
          <div className="max-w-1520p mx-auto px-[clamp(24px,4vw,64px)] ">
            <h1 className="text-36 text-white font-black uppercase ">
              TAKE A CLOSER LOOK
            </h1>
            <div className="grid grid-cols-[repeat(4,minmax(0,300px))] gap-x-[clamp(20px,2.5vw,40px)] justify-between pt-10p ">
              {CloserLookData.map(({ name, img, video }, index) => (
                <CloserLookCart
                  key={name}
                  title={name}
                  img={img}
                  video={video}
                  isPlay={playingIndex === index}
                  isDimmed={playingIndex !== null && playingIndex !== index}
                  setIsPlay={(value) => setPlayingIndex(value ? index : null)}
                />
              ))}
              {/*  */}
            </div>
          </div>
        </div>
      </section>
      {/*  */}
      <section className="relative bg-black py-64p ">
        <div className="max-w-1150p mx-auto  ">
          <h1 className="text-36 text-white font-semibold uppercase   ">
            IN THE MEDIA
          </h1>
          <div className="flex items-center justify-between  gap-20p pt-30p ">
            <MediaCart
              title="The Time Of India"
              description="with no display lighting up or notifications appearing on the wrist, the REP Band stay focused on quiety colleting the data"
              powerBy="The Times of India"
              titleStyle="bg-[red]  text-36  text-white font-Ucc uppercase "
            />
            <MediaCart
              title="money control"
              description="with no display lighting up or notifications appearing on the wrist, the REP Band stay focused on quiety colleting the data"
              powerBy="The Times of India"
              titleStyle=" bg-green text-26 text-white  font-bold lowercase "
            />
            <MediaCart
              title="India today"
              description="with no display lighting up or notifications appearing on the wrist, the REP Band stay focused on quiety colleting the data"
              powerBy="The Times of India"
              titleStyle=" text-36 text-[red] font-Pxi font-black uppercase"
            />
          </div>
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/1224 ">
          <Image
            src={RepBanner1}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/940 ">
          <Image
            src={RepBanner2}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/2066 ">
          <Image
            src={RepBanner3}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/1180 ">
          <Image
            src={RepBanner4}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/2330 ">
          <Image
            src={RepBanner5}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="w-full aspect-1920/4260 ">
          <Image
            src={RepBanner6}
            alt=""
            className="w-full object-center object-cover "
          />
        </div>
      </section>
      {/*  */}
      <section>
        <div className="max-w-1008p mx-auto ">
          <div className="p-32p ">
            <h2 className="text-24 text-dark-1 font-semibold ">
              Specifications
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-y-24p gap-x-100p pt-24p pl-10p ">
            <p className="text-16 text-dark-1 font-normal font-features-['liga'_off,'clig'_off]  ">
              Country of origin : <span className="text-gray-8 "> P.R.C.</span>
            </p>
            <p className="text-16 text-dark-1 font-normal font-features-['liga'_off,'clig'_off]  ">
              Marketed and Imported by:{" "}
              <span className="text-gray-8 ">
                Nexxbase Marketing Pvt. Ltd, Gurugram, Haryana
              </span>
            </p>
            <p className="text-16 text-dark-1 font-normal font-features-['liga'_off,'clig'_off]  ">
              Package Contains:{" "}
              <span className="text-gray-8 ">
                1 Noise REP Band, 1 magnetic charging dock, 1 user manual, 1
                warranty card
              </span>
            </p>
          </div>
          <div className="grid grid-cols-2 gap-36p p-32p  ">
            <div>
              <button
                onClick={() => HandleSpecifications(1)}
                className="w-full flex items-center justify-between p-10p text-18 capitalize border-b border-black "
              >
                <span>connectivity</span>
                <ShortArrowDown
                  className={`w-24p aspect-square duration-300  ${specifications === 1 ? "rotate-180" : "rotate-0"}  `}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${specifications === 1 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden ">
                  <div className=" grid grid-cols-2 gap-x-100p gap-y-24p pt-24p pl-10p  ">
                    <p className="text-16 text-dark-1 font-normal font-features-['liga'_off,'clig'_off] ">
                      System requirement: ios 17.0+ or Android 9.0+
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
            <div>
              <button
                onClick={() => HandleSpecifications(2)}
                className="w-full flex items-center justify-between p-10p text-18 capitalize border-b border-black "
              >
                <span>sensors</span>
                <ShortArrowDown
                  className={`w-24p aspect-square duration-300  ${specifications === 2 ? "rotate-180" : "rotate-0"}  `}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${specifications === 2 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden">
                  <div className=" grid grid-cols-2 gap-x-100p gap-y-24p pt-24p pl-10p  ">
                    <p className="text-16 text-dark-1 font-normal font-features-['liga'_off,'clig'_off] ">
                      Optical sensor array: multi-photodiode, multi-LED (Green,
                      Red, IR), PPG 25Hz IMU: accelerometer + gyroscope Skin
                      temperature sensor SpO₂ sensor
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
            <div>
              <button
                onClick={() => HandleSpecifications(3)}
                className="w-full flex items-center justify-between p-10p text-18 capitalize border-b border-black "
              >
                <span>battery & charging</span>
                <ShortArrowDown
                  className={`w-24p aspect-square duration-300 ${specifications === 3 ? "rotate-180" : "rotate-0"}  `}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${specifications === 3 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden ">
                  <div className="grid grid-cols-2 gap-x-100p gap-y-24p pt-24p pl-10p ">
                    <p className="text-16 text-dark-1 font-normal  font-features-['liga'_off,'clig'_off] ">
                      Typical usage time: up to 10 days
                    </p>
                    <p className="text-16 text-gray-8 font-normal font-features-['liga'_off,'clig'_off] ">
                      Charging: USB magnetic cable
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
            <div>
              <button
                onClick={() => HandleSpecifications(4)}
                className="w-full flex items-center justify-between p-10p text-18 capitalize border-b border-black "
              >
                <span>physical specifications</span>
                <ShortArrowDown
                  className={`w-24p aspect-square duration-300 ${specifications === 4 ? "rotate-180" : "rotate-0"}  `}
                />
              </button>
              <div
                className={`grid transition-all duration-300 ${specifications === 4 ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}
              >
                <div className="overflow-hidden ">
                  <div className="grid grid-cols-2 gap-x-100p gap-y-24p pt-24p pl-10p ">
                    <p className="text-16 text-dark-1 font-normal  font-features-['liga'_off,'clig'_off] ">
                      Weight: 26.5 g
                    </p>
                    <p className="text-16 text-gray-8 font-normal font-features-['liga'_off,'clig'_off] ">
                      Frame: stainless steel buckle finish
                    </p>
                    <p className="text-16 text-dark-1 font-normal  font-features-['liga'_off,'clig'_off] ">
                      Strap: nylon weave (breathable, lightweight)
                    </p>
                    <p className="text-16 text-gray-8 font-normal font-features-['liga'_off,'clig'_off] ">
                      Water resistance: 5ATM
                    </p>
                  </div>
                </div>
              </div>
            </div>
            {/*  */}
          </div>
        </div>
      </section>
      <section>
        <div className="max-w-1008p mx-auto py-50p ">
          <div className="py-24p px-32p ">
            <h2 className="text-24 text-dark-1 font-semibold ">FAQs</h2>
          </div>
          <div className="px-32p ">
            <div className="">
              <button
                onClick={() => toggle("about the product")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p bg-white cursor-pointer border-b border-dark-1 "
              >
                <span>About the product</span>
                <span
                  className={`duration-300 ${activeKey === "about the product" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("about the product")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Does the Noise REP Band have a screen?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      No. The Noise REP Band is screen-free by design. It tracks
                      your activity and wellness data on your wrist, then
                      seamlessly syncs your data to the NoiseFit App, where you
                      can view your insights and progress.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Why is the Noise REP Band screenless?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      A health band only works if you wear it. Removing the
                      screen keeps the band light, keeps the battery lasting,
                      and keeps your attention off the wrist and on the day.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How do I see my data?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Everything the Noise REP Band tracks lives in the NoiseFit
                      App. You wear the band, it senses continuously, and the
                      app turns those signals into scores you can act on.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What does REP measure?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      The Noise REP Band turns your body’s state into three
                      simple scores: Recovery, Sleep, and Effort. <br /> <br />
                      Recovery shows how ready your body is to take on the day.{" "}
                      <br /> Sleep reflects how well you rested and recovered
                      overnight. <br /> Effort reflects how much your body has
                      worked today. <br /> <br />
                      Together, they give you a clearer picture of how your body
                      is doing so you can train smarter, recover better, and
                      stay consistent.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What is the Recovery Score?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Every night while you sleep, your REP Band analyses your
                      Heart Rate Variability, resting heart rate, and breathing
                      rate. By morning it processes these into a single score
                      for how ready your body is to perform.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What is the Sleep Score?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Your REP Band tracks Wake, Light, Deep, and REM sleep
                      every night, plus naps through the day. The Sleep Score
                      combines duration, quality, and timing into one number
                      that feeds your morning Recovery score.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What is the Effort Score?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Every workout counts. REP Band combines your heart rate
                      zones, workout duration, and intensity to give you a clear
                      Effort Score so you can understand how hard your body is
                      working in every session.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What is Stamina?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Stamina reflects how well your body can sustain effort and
                      keep performing over time. Built through consistent
                      training and recovery, it helps you understand your
                      endurance and progress so you can go further, train
                      longer, and perform better.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        What health signals does the Noise REP Band track?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Heart rate, Heart rate variability, Resting heart rate,
                      respiratory rate, skin temperature variation (takes 7 days
                      to calibrate), sleep, stress.
                      <br />
                      <br />
                      VO₂ Max,SpO₂ [Coming soon]
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        How many sports modes does the Noise REP Band support?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      20+ sports modes. Auto-Workout Detection is available only
                      for walking, running, cycling, elliptical and rowing while
                      other workouts can be started manually.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        Does the Noise REP Band detect workouts automatically?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Yes. Your REP Band automatically detects activities like
                      running, walking, cycling, elliptical, and rowing, indoors
                      and outdoors, with no manual start.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        Is the Noise REP Band built for Indian users?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Yes. India spans Fitzpatrick skin types II through VI. The
                      Noise REP Band was calibrated on Indian users across
                      multiple skin tones, varying hair growth, age groups,
                      genders, and activity profiles, so sensing holds up across
                      the spectrum.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        How accurate is heart rate on the Noise REP Band?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      The Noise REP Band uses a multi-photodiode, multi-LED
                      optical sensor array that fires in timed sequences every
                      second, discards motion-corrupted signals, and fuses clean
                      paths together.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How much does the Noise REP Band weigh?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">27 grams.</p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        What colourways is the Noise REP Band available in?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      The Noise REP Band is available in four colourways: Vivid
                      Orange, Navy Blue, Classic Black, Sand Beige.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What is included in the box?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      1 Noise REP Band, 1 charging dock, 1 USB Type-C to Type-C
                      charging cable, 1 user manual, and a warranty card.
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="">
              <button
                onClick={() => toggle("getting started")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p bg-white cursor-pointer border-b border-dark-1 capitalize "
              >
                <span>getting started</span>
                <span
                  className={`duration-300 ${activeKey === "getting started" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("getting started")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How do I set up my Noise REP Band?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p inline-block ">
                      Watch this video to pair your Noise REP Band:{" "}
                    </p>
                    <Link href={""} className="text-16 text-blue-1 ">
                      https://www.youtube.com/watch?v=awsOxM6qhLU
                    </Link>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Why is the Noise REP Band screenless?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      A health band only works if you wear it. Removing the
                      screen keeps the band light, keeps the battery lasting,
                      and keeps your attention off the wrist and on the day.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Why won't my Noise REP Band sync?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      This usually points to a Bluetooth connection issue. Keep
                      the NoiseFit App running and allow it to work in the
                      background for a stable connection.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How long before my scores are accurate?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Your REP Band builds a personal baseline over the first
                      seven days of consistent wear. Recovery, Sleep, and Effort
                      scores sharpen as that baseline settles.
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="">
              <button
                onClick={() => toggle("battery & charging")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p bg-white cursor-pointer border-b border-dark-1 capitalize "
              >
                <span>battery & charging</span>
                <span
                  className={`duration-300 ${activeKey === "battery & charging" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("battery & charging")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        What is the battery life of the Noise REP Band?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p inline-block ">
                      Up to 10 days on a full charge. Battery performance varies
                      with usage and settings.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How do I charge the Noise REP Band?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Watch this video to charge your Noise REP Band:
                      <Link href={""} className="text-16 text-blue-1 ">
                        https://youtu.be/yxJXPqLTjF8?si=ZvmPR2wX4bBZZ2oV
                      </Link>
                      <br />
                      <br />
                      Watch this video to understand the lights on your Noise
                      REP Band:{" "}
                      <Link href={""} className="text-16 text-blue-1 ">
                        https://youtu.be/yhQUzRSkneE?si=LxbjtJ4Slf5Kf0vS
                      </Link>
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How do I check the battery level?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Your battery level is shown in the NoiseFit App. Open the
                      app and check the top-right corner of the home screen to
                      see your Noise REP Band&#39;s charge.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Which adapter should I use?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Use a low-power adapter (5V/1A) or connect the charging
                      cable to a laptop or PC USB port. Avoid unsupported
                      high-power fast chargers.
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="">
              <button
                onClick={() => toggle("app")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p bg-white cursor-pointer border-b border-dark-1 capitalize "
              >
                <span>app</span>
                <span
                  className={`duration-300 ${activeKey === "app" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("app")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        What app does the Noise REP Band work with?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p inline-block ">
                      The NoiseFit App is the companion app for your Noise REP
                      Band.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Is there a subscription?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      No. Everything the Noise REP Band tracks is yours from day
                      one. There is no monthly fee to unlock your own health
                      data.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>
                        How do I manage my profile and preferences?
                      </strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Open the NoiseFit App and go to device settings to manage
                      your profile and band preferences.
                    </p>
                  </>
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>Can I change units of measurement?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p ">
                      Yes. Measurement units can be changed in the NoiseFit App.
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="">
              <button
                onClick={() => toggle("syncing")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p bg-white cursor-pointer border-b border-dark-1 capitalize "
              >
                <span>syncing</span>
                <span
                  className={`duration-300 ${activeKey === "syncing" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("syncing")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>How does the Noise REP Band sync data?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p inline-block ">
                      Your REP Band syncs over Bluetooth with the NoiseFit App.
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
            <div className="">
              <button
                onClick={() => toggle("health features")}
                className="w-full flex items-center justify-between text-18 text-dark-1 font-semibold py-18p  bg-white cursor-pointer border-b border-dark-1 capitalize "
              >
                <span>health features</span>
                <span
                  className={`duration-300 ${activeKey === "health features" ? "rotate-180" : "rotate-0"}`}
                >
                  <ShortArrowDown className="w-20p aspect-square " />
                </span>
              </button>

              <Collapse isOpen={isOpen("health features")}>
                <div className=" pt-16p ">
                  <>
                    <p className=" text-16 text-dark-1 pb-8p ">
                      <strong>What are the key Health features offered?</strong>
                    </p>
                    <p className="text-16 text-gray-8 pb-10p inline-block ">
                      Continuous heart rate | Heart rate variability | Resting
                      heart rate | Respiratory rate | Skin temperature variation
                      (takes 7 days to calibrate) | All-day stress | Four-stage
                      sleep with nap detection | Recovery Score | Stamina | 20+
                      sports modes | Effort | 5 auto workout detection: Walking,
                      Running, Cycling, Elliptical & Rowing
                      <br />
                      <br />
                      VO₂ Max,SpO₂ [Coming soon]
                    </p>
                  </>
                </div>
              </Collapse>
            </div>
            {/*  */}
          </div>
        </div>
      </section>
      {/*  */}
      <section>
        <div className="max-w-1008p mx-auto py-40p ">
          <h2 className="text-18 text-black pb-20p ">Disclaimer</h2>
          <ol className="flex flex-col gap-10p ">
            <li className="text-12 text-black ">
              1.The Noise REP Band is meant for general wellness and fitness
              purposes only and not for medical purposes.
            </li>
            <li className="text-12 text-black ">
              2.The Noise REP Band is rated 5ATM and is suitable for pool and
              open-water use, not for diving, hot water, or sauna environments.
            </li>
            <li className="text-12 text-black ">
              3.Noise REP Band comes with up to 10 days of battery life but it
              varies with usage and settings.
            </li>
            <li className="text-12 text-black ">
              4.The Noise REP Band senses heart rate continuously, every second,
              through the day and night.
            </li>
            <li className="text-12 text-black ">
              5.Recovery, Sleep, and Effort scores become more accurate after an
              initial baseline period of seven days of consistent wear.
            </li>
            <li className="text-12 text-black ">
              6.The actual product may differ slightly in appearance from the
              illustrations and pictures provided.
            </li>
            <li className="text-12 text-black ">
              Lucky for you, India’s no. 1 smartwatch brand has everything
              covered. Noise smart watches come with a comprehensive suite of
              features to enhance daily living. Along with a stellar design, our
              products are well suited for the daily needs of both Android and
              Apple users. Among the best smart watches in India, make your
              selection by exploring our complete collection at the earliest.
            </li>
          </ol>
        </div>
      </section>
      {/*  */}
      <section>
        <div className="max-w-1008p mx-auto p-15p ">
          <div>
            <h3 className="text-12 text-black font-bold ">
              Buy Noise REP Band Online
            </h3>
            <p className="text-12 text-black font-light ">
              Buy once. Track forever. The Noise REP Band is a 24/7 fitness
              tracker with a screen-free design. It senses continuously, day and
              night, with up to 10 days of battery and no screen to pull you out
              of the moment. It turns your body signals into three scores:
              sleep, recovery and effort. Each day feeds the next, and the app
              shows you exactly where you stand in it. All the data is yours
              from day one, no monthly subscription needed.
            </p>
          </div>
          <div>
            <h3 className="text-12 text-black font-bold ">
              Why should you choose the Noise REP Band?
            </h3>
            <p className="text-12 text-black font-light ">
              No subscription. No paywall on your health data. Everything is
              yours from day one. The Noise REP Band is a subscription-free 24/7
              fitness tracker and recovery band that turns continuous sensing
              into insight that adapts to you. Four-stage sleep tracking.
              Continuous heart rate tracking, SpO₂ blood oxygen, resting heart
              rate, respiratory rate, skin temperature, and all-day stress
              tracking. 20+ sports modes. Engineered for every skin tone and
              calibrated on Indian users across the Fitzpatrick spectrum, so
              sensing holds up on Indian skin tone where most wearables fall
              short.
            </p>
          </div>
          <div>
            <h3 className="text-12 text-black font-bold ">
              Shop the Noise REP Band online in India
            </h3>
            <p className="text-12 text-black font-light ">
              Available for online purchase across India. Built to track the
              signals that matter, the band brings recovery tracking, sleep
              tracking, and heart rate tracking together in a single screen-free
              design, running 24/7 with no subscription for life. Continuous
              health tracking, subscription-free intelligence, and serious
              performance data, made for how you actually train, rest, and
              recover. Choose from four colourways: Vivid Orange, Navy Blue,
              Classic Black, and Sand Beige.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
