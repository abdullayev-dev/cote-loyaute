"use client";

import React, { useEffect, useState } from "react";
import PerfumeList from "@/components/PerfumeList";
import { Perfume } from "../../Context/CardContext";

export default function HomePage() {
  const [perfumes, setPerfumes] = useState<Perfume[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPerfumes = async () => {
      try {
        const res = await fetch("/api/perfumes");
        const data = await res.json();
        setPerfumes(data);
      } catch (err) {
        console.error("Xatolik:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchPerfumes();
  }, []);

  if (loading) return <p>Yuklanmoqda...</p>;

  return (
    <main className="p-4">
      <h1 className="text-2xl font-bold mb-4">Bizning Atirlar</h1>
      <PerfumeList perfumes={perfumes} />
    </main>
  );
}
