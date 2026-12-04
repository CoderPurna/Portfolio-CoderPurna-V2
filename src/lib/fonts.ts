import { Geist, Geist_Mono } from "next/font/google";
import localFont from "next/font/local";

export const fontProfile = localFont({
  src: [
    { path: "../assets/fonts/instagram-sans/InstagramSans-Regular.ttf", weight: "400" },
    { path: "../assets/fonts/instagram-sans/InstagramSans-Medium.ttf", weight: "500" },
    { path: "../assets/fonts/instagram-sans/InstagramSans-Bold.ttf", weight: "700" },
  ],
  display: "swap",
});

export const fontSans = Geist({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-sans",
});

export const fontMono = Geist_Mono({
  display: "swap",
  subsets: ["latin"],
  variable: "--font-mono",
});
