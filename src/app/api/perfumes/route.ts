// app/api/perfumes/route.ts
import { NextResponse } from "next/server";
export const GET = async () => {
    const perfumes = [
    {
      uid: "1",
      name: "Chanel No. 5",
      price: 130,
      gender: "Ayollar",
      image: "/images/chanel.jpg",
      description: "Klassik, nafis va doimiy ayollar parfyumi. Yengil gul iforlariga ega.",
    },
    {
      uid: "2",
      name: "Dior Sauvage",
      price: 160,
      gender: "Erkaklar",
      image: "/images/sauvage.jpg",
      description: "Tog‘ havosi va ziravorlar aralashgan kuchli ifor. Erkaklar uchun mukammal tanlov.",
    },
    {
      uid: "3",
      name: "Creed Aventus",
      price: 250,
      gender: "Uniseks",
      image: "/images/aventus.jpg",
      description: "Mevali va yog‘ochli notalar bilan o‘ziga jalb qiluvchi noyob ifor.",
    },
    {
      uid: "4",
      name: "Gucci Bloom",
      price: 140,
      gender: "Ayollar",
      image: "/images/gucci-bloom.jpg",
      description: "Jasmin va tuberoza aralashmasi bilan gullarga boy ayollar parfyumi.",
    },
    {
      uid: "5",
      name: "Tom Ford Noir",
      price: 180,
      gender: "Erkaklar",
      image: "/images/tom-ford-noir.jpg",
      description: "Sirli va zamonaviy erkaklar uchun. Yengil shirin va yog‘ochli notalar.",
    },
    {
      uid: "6",
      name: "YSL Libre",
      price: 155,
      gender: "Ayollar",
      image: "/images/ysl-libre.jpg",
      description: "Erkinlikni his qiladigan jasoratli ayollar uchun yangi avlod parfyumi.",
    },
    {
      uid: "7",
      name: "Armani Code",
      price: 170,
      gender: "Erkaklar",
      image: "/images/armani-code.jpg",
      description: "Tungi chiqishlar uchun ideal, sirli va jozibador erkak ifori.",
    },
    {
      uid: "8",
      name: "Maison Francis Kurkdjian Baccarat Rouge 540",
      price: 320,
      gender: "Uniseks",
      image: "/images/baccarat.jpg",
      description: "Shirin, murakkab va o‘ziga tortuvchi. Premium segmentdagi mashhur parfyum.",
    }
  ];

  return NextResponse.json(perfumes);
};
