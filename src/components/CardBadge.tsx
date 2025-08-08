// components/CartBadge.tsx
"use client";

import Link from "next/link";
import { HiShoppingBag } from "react-icons/hi2";
import { useCart } from "../../Context/CardContext";

const CartBadge = () => {
  const { totalItems } = useCart();

  return (
    <Link href="/cart" className="relative text-gray-800">
      <HiShoppingBag size={24} />
      {totalItems > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
          {totalItems}
        </span>
      )}
    </Link>
  );
};

export default CartBadge;
