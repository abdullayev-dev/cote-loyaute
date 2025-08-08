import type { Metadata } from "next";
import localFont from "next/font/local";
import { Raleway } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/Footer";
import { createClient } from "@/prismicio";
import { isFilled } from "@prismicio/client";
import { ViewTransitions } from "next-view-transitions";
import Navbar from "@/components/Navbar";
import { CartProvider } from "../../Context/CardContext";

// Clerk
import {
  ClerkProvider,
  SignInButton,
  SignUpButton,
  SignedIn,
  SignedOut,
  UserButton,
} from '@clerk/nextjs';

const raleway = Raleway({
  variable: "--font-raleway",
  subsets: ["latin"],
  display: "swap"
});

const gambarino = localFont({
  variable: "--font-gambarino",
  src: "./gambarino.woff2",
  display: "swap"
});

type NavbarProps = {
  settings: any; // yoki aniq typeni bilsangiz: settings: SettingsType;
};

export async function generateMetadata(): Promise<Metadata> {
  const client = createClient();
  const settings = await client.getSingle("settings");

  return {
    title: settings.data.site_title || "Cote Royale Paris",
    description: settings.data.meta_description || "Discover the exquisite collection of luxury fragrances by Cote Royale Paris.",
    openGraph: {
      images: isFilled.image(settings.data.fallback_og_image)
        ? [settings.data.fallback_og_image.url]
        : ["/og-image.png"],
    }
  }
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  const client = createClient();
  const settings = await client.getSingle("settings");

  return (
    <ClerkProvider>
      <ViewTransitions>
        <html lang="en" className={`${raleway.variable} ${gambarino.variable} antialiased`}>
          <body className="bg-neutral-900 text-white">
            <CartProvider>

              {/* 🔐 Clerk foydalanuvchi auth header */}
              <header className="flex justify-end items-center p-4 gap-4 h-16">
                <SignedOut>
                  <SignInButton />
                  <SignUpButton>
                    <button className="bg-[#6c47ff] text-white rounded-full font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 cursor-pointer">
                      Sign Up
                    </button>
                  </SignUpButton>
                </SignedOut>
                <SignedIn>
                  <UserButton />
                </SignedIn>
              </header>

              <Navbar settings={settings} />
              <main className="pt-14 md:pt-16">
                {children}
              </main>
              <Footer />
            </CartProvider>
          </body>
        </html>
      </ViewTransitions>
    </ClerkProvider>
  );
}
