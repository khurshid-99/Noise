import { LoveIcon, Star } from "@/client/libs/Icons";
import { CollectionImg1, OfferLogo } from "@/Images";
import Image from "next/image";

const CollectionCart = () => {
  return (
    <div className="w-full aspect-435/480 flex flex-col gap-14p ">
      <div className="relative w-full aspect-435/310 px-40p pt-28p pb-16p bg-gray-16 ">
        <Image
          src={CollectionImg1}
          alt=""
          className="w-full aspect-435/310 object-contain object-center "
        />
        <button className="absolute z-99 right-10p bottom-10p text-black ">
          <LoveIcon />
        </button>
      </div>
      {/*  */}
      <div className="px-24p pb-24p flex flex-col gap-14p ">
        <div>
          <div className="flex items-center justify-between ">
            <h2 className="text-16 text-black font-medium leading-6 ">
              Halo 2 - Limited E...
            </h2>
            <span className="flex items-center gap-5p ">
              <Star />
              <span className="text-10 text-black ">5.0</span>
            </span>
          </div>
          <span className="text-10 text-gray-1 ">
            Rotating Bezel | 1.43&#34; AMOLED Display
          </span>
        </div>

        <div className="flex items-center justify-between ">
          <div className="flex items-center gap-8p ">
            <h3 className="text-16 text-black font-semibold leading-6 ">
              ₹4,499
            </h3>
            <div className="flex items-center gap-5p ">
              <span className="text-10 text-gray-1 line-through ">₹6,999</span>
              <span className="text-10 text-green uppercase ">35% off</span>
            </div>
          </div>
          <div>
            <ul>
              <li>
                <span className="inline-block w-16p aspect-square rounded-50p bg-[red] "></span>
              </li>
            </ul>
          </div>
        </div>
        <div className="flex items-center gap-5p ">
          <div className="w-25p aspect-square ">
            <Image
              src={OfferLogo}
              alt=""
              className="w-full aspect-square object-contain object-center "
            />
          </div>
          <span className="text-14 text-green   ">Offer Price ₹7,039</span>
        </div>
        <div>
          <label htmlFor="" className="flex items-center gap-6p ">
            <input type="checkbox" />
            <span className="text-14 text-gray-3 leading-6 ">
              Add to compare
            </span>
          </label>
        </div>
      </div>
    </div>
  );
};

export default CollectionCart;
