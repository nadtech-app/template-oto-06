import type { Metadata } from "next";
import "./globals.css";
import { Footer, Header } from "@/components/sites/wolf/Site";
export const metadata:Metadata={title:{default:"Wolf Detailing",template:"%s | Wolf Detailing"},description:"Chăm sóc xe chuẩn detailing cùng Wolf Detailing."};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="vi" suppressHydrationWarning><head><link rel="preconnect" href="https://fonts.googleapis.com"/><link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous"/><link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&display=swap" rel="stylesheet"/></head><body suppressHydrationWarning><Header/>{children}<Footer/></body></html>;}
