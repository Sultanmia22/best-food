import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Link from "next/link";
import CartProvider from "@/Context/CartProvider";
import Image from "next/image";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Best Food",
  description: "Provide best food",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >

        <header className="flex justify-between items-center  px-5 py-3 border-b-2 border-gray-300">
          <Link href={'/'} className="flex gap-2 items-center">
            {/* <img src="/logo.png" alt="" className="w-15 h-15 rounded-full" /> */}

            <Image width={60} height={60} src="/logo.png" alt="" className=" rounded-full"/>

            <h2 className="font-bold">Best Food</h2>
          </Link>
          <div className=" space-x-5 font-bold">
            <Link href={'/foods'}>Foods</Link>
            <Link href={'/reviews'}>Reviews</Link>
            <Link href={'/feedback'}>Feedback</Link>
          </div>
        </header>

        <CartProvider>
        {children}
         <ToastContainer />
        </CartProvider>
        
      </body>
    </html>
  );
}
