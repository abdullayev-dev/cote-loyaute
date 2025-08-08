// components/PerfumeList.tsx
import React from "react";
import { Perfume } from "../../Context/CardContext";
import PerfumeCard from "./Perfumecard";


type Props = {
  perfumes: Perfume[];
};

const PerfumeList: React.FC<Props> = ({ perfumes }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
      {perfumes.map((perfume) => (
        <PerfumeCard key={perfume.uid} perfume={perfume} />
      ))}
    </div>
  );
};

export default PerfumeList;
