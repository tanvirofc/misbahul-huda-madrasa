import type { Metadata } from "next";
import { Noto_Sans_Bengali } from "next/font/google";
import "./globals.css";

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ["latin", "bengali"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "মিসবাহুল হুদা ওয়াত তারবিয়াহ ইন্টারন্যাশনাল মাদরাসা",
  description: "কুরআন ও সুন্নাহর আলোকে গড়া প্রজন্ম",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="bn">
      <body className={notoSansBengali.className}>
        {children}
      </body>
    </html>
  );
}