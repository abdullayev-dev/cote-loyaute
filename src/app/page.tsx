// app/page.tsx
import { type Metadata } from "next";
import { notFound } from "next/navigation";
import { asImageSrc } from "@prismicio/client";
import { SliceZone } from "@prismicio/react";

import { createClient } from "@/prismicio";
import { components } from "@/slices";

import PerfumeList from "@/components/PerfumeList";

export default async function Page() {
  const client = createClient();
  const page = await client.getSingle("homepage").catch(() => notFound());

  // 🔽 API orqali perfumes ro‘yxatini olish
  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/api/perfumes`, {
    cache: "no-store",
  });

  const perfumes = await res.json();

  return (
    <main className="p-6">
      <SliceZone slices={page.data.slices} components={components} />

      {/* 🛒 Ommabop parfyumlar */}
      <section className="mt-10">
        <h2 className="text-2xl font-bold mb-4">Ommabop Parfyumlar</h2>
        <PerfumeList perfumes={perfumes} />
      </section>
    </main>
  );
}

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  const page = await client.getSingle("homepage").catch(() => notFound());

  return {
    title: page.data.meta_title,
    description: page.data.meta_description,
    openGraph: {
      images: [{ url: asImageSrc(page.data.meta_image) ?? "" }],
    },
  };
}
