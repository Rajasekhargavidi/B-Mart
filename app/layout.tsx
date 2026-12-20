import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {title:"B MART | Fresh picks. Everyday essentials.",description:"Discover everyday grocery essentials with B MART. Browse, build your basket and order with local personal service."};
export default function RootLayout({children}:{children:React.ReactNode}) {return <html lang="en"><body>{children}</body></html>;}
