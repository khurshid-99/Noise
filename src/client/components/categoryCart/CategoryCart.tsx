import { CategoryCardImg1 } from "@/Images";
import Image from "next/image";
import Link from "next/link";

const CategoryCart = () => {
  return (
    <div className=" w-[306px] aspect-306/377  rounded-16p overflow-hidden bg-[green]">
      <Link href={"/collection'"} className="">
        <Image
          src={CategoryCardImg1}
          alt=""
          className="w-full aspect-auto object-center object-cover "
        />
      </Link>
    </div>
  );
};

export default CategoryCart;
