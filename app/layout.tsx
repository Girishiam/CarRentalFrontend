import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Providers } from "./providers";
import GlobalLoader from "@/components/GlobalLoader";

const poppins = Poppins({
  weight: ['300', '400', '500', '600', '700', '800', '900'],
  subsets: ["latin"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Cool Breeze Cars - Premium Car Rental Service",
  description: "Experience luxury and comfort with Cool Breeze Cars. Rent premium vehicles for your next adventure.",
  keywords: ["car rental", "luxury cars", "premium vehicles", "car hire", "Cool Breeze Cars"],
  authors: [{ name: "Cool Breeze Cars" }],
  openGraph: {
    title: "Cool Breeze Cars - Premium Car Rental Service",
    description: "Experience luxury and comfort with Cool Breeze Cars",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                const theme = localStorage.getItem('theme') || 
                  (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
                if (theme === 'dark') {
                  document.documentElement.classList.add('dark');
                }
              } catch (e) {}
            `,
          }}
        />
      </head>
      <body className={`${poppins.variable} antialiased`}>
        <GlobalLoader />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}

