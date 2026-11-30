"use client";

import { useScaleIn } from "@/client/hooks/useScaleIn";
import { useStackedScrollNav } from "@/client/hooks/useStackedScrollNav";
import {
  HomeAudioBanner1,
  HomeAudioBanner2,
  HomeAudioBanner3,
  HomeAudioBanner4,
  HomeAudioBanner5,
  NoiseLoader,
} from "@/Images";
import Image from "next/image";
import { useRef, useState } from "react";

const series = [
  { name: "Homestage 2.1", banner: HomeAudioBanner2 },
  { name: "Homestage 3.2", banner: HomeAudioBanner3 },
  { name: "Homestage 5.1", banner: HomeAudioBanner4 },
  { name: "Homestage 5.2.4", banner: HomeAudioBanner5 },
];

export default function HomeAudio() {
  const mainRef = useRef<HTMLDivElement>(null);
  const headerRef = useScaleIn<HTMLDivElement>({ from: 0.5 });
  const [loading, setLoading] = useState(false);

  const { activeIndex, scrollToIndex } = useStackedScrollNav(mainRef, {
    // markers: true,
  });

  return (
    <>
      {loading ? (
        <div className="w-full h-[90vh] bg-white flex items-center justify-center ">
          <Image
            src={NoiseLoader}
            alt="Loading"
            className="w-60p aspect-square "
          />
        </div>
      ) : (
        <main className="w-full  ">
          {/* Hero Banner */}
          <header
            ref={headerRef}
            className="w-full aspect-1920/1400 overflow-hidden"
          >
            <Image
              src={HomeAudioBanner1}
              alt="Master Series"
              priority
              className="w-full h-full object-cover object-center"
            />
          </header>

          <section className=" w-full bg-black pt-14p ">
            {/* Product Navigation */}
            <nav className="sticky top-0 z-9999 mx-auto w-fit px-10p py-8p border border-white rounded-50p bg-dark-5 mb-10p ">
              <ul className="flex items-center gap-6p">
                {series.map(({ name }, index) => (
                  <li key={name}>
                    <button
                      onClick={() => scrollToIndex(index)}
                      type="button"
                      aria-current={activeIndex === index ? "true" : undefined}
                      className={`px-18p py-11p rounded-50p text-13 uppercase cursor-pointer transition-all duration-300 border ${
                        activeIndex === index
                          ? "bg-white-2 text-white border-white"
                          : "border-transparent text-white/70"
                      }`}
                    >
                      {name}
                    </button>
                  </li>
                ))}
              </ul>
            </nav>

            {/* Animated Banners */}
            <div ref={mainRef} className="w-full">
              {series.map(({ name, banner }, index) => (
                <div
                  key={name}
                  className={`card w-full aspect-1920/670 ${
                    index === series.length - 1 ? "relative z-999" : ""
                  }`}
                >
                  <Image
                    src={banner}
                    alt={`${name} ${index + 1}`}
                    sizes="100vw"
                    className="image w-full h-full object-cover object-center"
                  />
                </div>
              ))}
            </div>
            {/*  */}
          </section>
        </main>
      )}
    </>
  );
}
