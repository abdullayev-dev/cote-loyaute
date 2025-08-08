"use client";

import React from "react";
import { Perfume, useCart } from "../../Context/CardContext";

type PerfumeCardProps = {
  perfume: Perfume;
};

const PerfumeCard: React.FC<PerfumeCardProps> = ({ perfume }) => {
  const { addToCart } = useCart();

  return (
    <div className="bg-white rounded shadow p-4 hover:shadow-md transition">
      <img
        src={perfume.image}
        alt={perfume.name}
        className="w-full h-48 object-cover rounded mb-4"
      />
      <h3 className="text-lg font-semibold">{perfume.name}</h3>
      <p className="text-gray-600">${perfume.price}</p>
      {perfume.gender && (
        <p className="text-sm text-gray-500">Jinsi: {perfume.gender}</p>
      )}
      <p className="text-sm text-gray-500 mt-1">
        {perfume.description?.slice(0, 60)}...
      </p>

      <button
       onClick={() =>
        addToCart({
          uid: perfume.uid,
          name: perfume.name,
          price: perfume.price,
          gender: perfume.gender,
          image: perfume.image,
          description: perfume.description,
        })
      }
        className="mt-4 bg-black text-white px-4 py-2 rounded hover:bg-gray-800 w-full"
      >
        Savatchaga qo‘shish
      </button>
    </div>
  );
};

export default PerfumeCard;
