// app/perfume/[uid]/page.tsx

import { notFound } from "next/navigation";
import React from "react";

// Hozircha dummy data bilan ishlaymiz
const dummyPerfumes = [
  { uid: "bleu-de-chanel", name: "Bleu de Chanel", description: "Yangi, zamonaviy va erkaklarga mos." },
  { uid: "dior-sauvage", name: "Dior Sauvage", description: "Yovvoyi va jozibali hidlar aralashmasi." },
];

type Props = {
  params: { uid: string };
};

export default function PerfumeDetailPage({ params }: Props) {
  const perfume = dummyPerfumes.find((p) => p.uid === params.uid);

  if (!perfume) return notFound();

  return (
    <div className="min-h-screen bg-white text-black p-6">
      <h1 className="text-3xl font-bold mb-4">{perfume.name}</h1>
      <p className="text-lg">{perfume.description}</p>
    </div>
  );
}
