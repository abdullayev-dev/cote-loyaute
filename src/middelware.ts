import { clerkMiddleware } from "@clerk/nextjs/server";

export default clerkMiddleware();

export const config = {
  matcher: [
    // Static fayllarni tashlab ketadi
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',

    // API yo‘llar uchun doim ishlaydi
    '/(api|trpc)(.*)',

    // Admin panel, profil va checkout uchun
    '/admin(.*)',
    '/profile(.*)',
    '/checkout(.*)',
  ],
};
