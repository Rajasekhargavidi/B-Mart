import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"B Mart | Fresh picks. Everyday essentials.",description:"Shop groceries and daily essentials with B Mart."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
