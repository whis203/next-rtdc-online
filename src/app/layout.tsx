import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";
import Footer from "./components/footer";
import Live2DModel from "./components/Live2DModel";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Rồng Thần Đại Chiến",
  description: "Game nhập vai mới nhất và hot nhất cốt truyện 7 viên ngọc rồng",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <script src="https://cdn.jsdelivr.net/gh/stevenjoezhang/live2d-widget@latest/autoload.js"></script>
        <link rel="icon" type="image/png" href="/Icon.png" />
      </head>
      <body className="bg-[#b3afaf] max-w-[900px] mx-auto ">
        {children}
        <Live2DModel />
        <Footer />
      </body>
    </html>
  );
}
