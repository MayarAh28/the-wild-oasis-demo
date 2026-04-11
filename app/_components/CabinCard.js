import { UsersIcon } from "@heroicons/react/24/solid";
import Image from "next/image";
import Link from "next/link";

function CabinCard({ cabin }) {
  const { id, name, maxCapacity, regularPrice, discount, image } = cabin;

  return (
    <div className="flex flex-col sm:flex-row border-primary-800 border">
      <div className="flex-1 relative min-h-[10rem] sm:min-h-[12rem] lg:min-h-[16rem]">
        <Image
          fill
          src={image}
          alt={`Cabin ${name}`}
          className="object-cover sm:border-r sm:border-primary-800"
        />
      </div>
      <div className="flex-grow">
        <div className="pt-4 pb-3 px-4 sm:pt-5 sm:pb-4 sm:px-6 bg-primary-950">
          <h3 className="text-accent-500 font-semibold text-lg sm:text-xl mb-2">
            Cabin {name}
          </h3>

          <div className="flex gap-2 items-center mb-1">
            <UsersIcon className="h-4 w-4 text-primary-600" />
            <p className="text-sm sm:text-base text-primary-200">
              For up to <span className="font-bold">{maxCapacity}</span> guests
            </p>
          </div>

          <p className="flex gap-2 justify-end items-baseline">
            {discount > 0 ? (
              <>
                <span className="text-xl sm:text-2xl font-[350]">
                  ${regularPrice - discount}
                </span>
                <span className="line-through font-semibold text-primary-600 text-xs sm:text-sm">
                  ${regularPrice}
                </span>
              </>
            ) : (
              <span className="text-xl sm:text-2xl font-[350]">${regularPrice}</span>
            )}
            <span className="text-primary-200 text-xs sm:text-sm">/ night</span>
          </p>
        </div>

        <div className="bg-primary-950 border-t border-t-primary-800 text-right">
          <Link
            href={`/cabins/${id}`}
            className="border-l border-primary-800 py-2 sm:py-3 px-4 sm:px-5 inline-block hover:bg-accent-600 transition-all hover:text-primary-900 text-xs sm:text-sm"
          >
            Details & reservation &rarr;
          </Link>
        </div>
      </div>
    </div>
  );
}

export default CabinCard;
