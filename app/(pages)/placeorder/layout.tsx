import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "@/app/globals.css";
import App from "@/app/components/App";
import { StoreProvider } from "@/app/redux/StoreProvider";

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: "Place Order",
  description: "Place Order",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={inter.className}
      >
        <StoreProvider>
          <App>
            {children}
          </App>
        </StoreProvider>
      </body>
    </html>
  );
}
