"use client";

import ProductCard from "@/client/components/productCard/ProductCard";
import RecentProductCard from "@/client/components/recentProductCard/RecentProductCard";
import { useScaleIn } from "@/client/hooks/useScaleIn";
import {
  CategoryCardImg1,
  HomeBanner1,
  HomeBanner2,
  HomeBanner3,
  HomeBanner4,
  HomeBanner5,
  HomeBanner6,
  NoiseX,
} from "@/Images";
import Image from "next/image";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// import required modules
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import Nav from "@/client/components/nav/Nav";
import CategoryCart from "@/client/components/categoryCart/CategoryCart";

export default function Home() {
  const headerRef = useScaleIn<HTMLDivElement>({ from: 0.5 });

  return (
    <main className="w-full bg-white relative ">
      <Nav style="absolute z-9999 " />
      {/*  */}
      <header ref={headerRef} className="w-full ">
        <Swiper
          spaceBetween={20}
          effect={"fade"}
          // navigation={true}
          pagination={{
            clickable: true,
          }}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          loop={true}
          speed={300}
          modules={[EffectFade, Navigation, Autoplay, Pagination]}
          className="mySwiper"
        >
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(222,181,157)_0%,rgb(255,255,255)_100%,rgb(247,197,204)_100%)] px-52p pt-55p  ">
              <Image
                src={HomeBanner1}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full aspect-1790/800 "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(255,102,60)_0%,rgba(51,71,100,0)_100%)] px-52p pt-55p">
              <Image
                src={HomeBanner2}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full  aspect-1790/800  "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(17,17,17)_0%,rgb(255,255,255)_100%)] px-52p pt-55p  ">
              <Image
                src={HomeBanner3}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full  aspect-1790/800  "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(61,75,81)_0%,rgb(255,255,255)_100%,rgb(247,197,204)_100%)] px-52p pt-55p  ">
              <Image
                src={HomeBanner4}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full  aspect-1790/800  "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(0,0,0)_0%,rgba(51,71,100,0)_100%)] px-52p pt-55p  ">
              <Image
                src={HomeBanner5}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full  aspect-1790/800  "
              />
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className="w-full bg-[linear-gradient(180deg,rgb(45,90,172)_0%,rgb(255,255,255)_100%,#33476400)] px-52p pt-55p  ">
              <Image
                src={HomeBanner6}
                alt=""
                loading="eager"
                className="rounded-t-20p w-full  aspect-1790/800  "
              />
            </div>
          </SwiperSlide>
        </Swiper>
      </header>

      {/* Explore by Category  */}

      <section className="max-w-1790p mx-auto px-120p py-20p flex flex-col gap-30p ">
        <h2 className="text-30 text-black font-Inter font-bold ">
          Explore by Categor
        </h2>
        <div className="select-none ">
          <Swiper spaceBetween={20} slidesPerView={"auto"} className="mySwiper">
            <SwiperSlide className="w-fit! ">
              <CategoryCart />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <CategoryCart />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <CategoryCart />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <CategoryCart />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <CategoryCart />
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Top Picks For You */}

      <section className="max-w-1790p mx-auto px-120p py-20p flex flex-col gap-30p bg-[red] ">
        <h2 className="text-30 text-black font-Inter font-bold ">
          Top Picks For You
        </h2>
        <div className=" pb-10p ">
          <Swiper spaceBetween={10} slidesPerView={"auto"}  className="mySwiper ">
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
            <SwiperSlide className="w-fit! ">
              <ProductCard />
            </SwiperSlide>
          </Swiper>
        </div>
      </section>

      {/* Fresh Finds */}

      <section className="max-w-1790p mx-auto px-120p py-20p flex flex-col gap-30p ">
        <h2 className="text-30 text-black font-Inter font-bold ">
          Fresh Finds
        </h2>
        <div className="flex gap-10p ">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </section>

      {/* */}

      <section className="max-w-1790p mx-auto px-52p pt-115p pb-45p ">
        <Link href={""}>
          <div>
            <Image
              src={NoiseX}
              alt=""
              loading="eager"
              className="w-full object-cover object-center rounded-20p "
            />
          </div>
        </Link>
      </section>

      {/* Be Limitless */}
      <section className="max-w-1790p mx-auto px-120p py-20p flex flex-col gap-30p ">
        <h2 className="text-30 text-black font-Inter font-bold ">
          Be Limitless
        </h2>
        <div className="flex gap-10p ">
          <ProductCard />
          <ProductCard />
          <ProductCard />
        </div>
      </section>

      {/*  */}
      <section className="max-w-1790p mx-auto px-52p pt-115p pb-45p ">
        <Link href={""}>
          <div>
            <Image
              src={NoiseX}
              alt=""
              loading="eager"
              className="w-full object-cover object-center rounded-20p "
            />
          </div>
        </Link>
      </section>

      {/* Recently Viewed */}

      <section className="max-w-1790p mx-auto px-120p py-20p flex flex-col gap-30p ">
        <h2 className="text-30 text-black font-Inter font-bold ">
          Recently Viewed
        </h2>
        <div className="flex gap-10p ">
          <RecentProductCard />
          <RecentProductCard />
        </div>
      </section>

      {/*  */}
    </main>
  );
}
