import type { Metadata } from "next";
import { Halant } from "next/font/google";
import { Inter } from "next/font/google";
import "./globals.css";
import "@/lib/gsap-setup";
import { ServiceWrapper } from "@/components/ServiceWrapper";
import Tag from "@/tag/Tag";
import { getVisualEditScript } from "@/utils/visual-edit-script";
import { Roboto } from "next/font/google";



export const metadata: Metadata = {
  title: 'Boston\'s Pizza Playa del Carmen | Sports Bar & Restaurant',
  description: 'Experience Playa del Carmen\'s favorite sports bar & pizzeria. Handcrafted pizzas, live games, signature cocktails, and a family-friendly atmosphere. Book your table or order online!',
  keywords: ["Pizza Playa del Carmen, Sports Bar Playa del Carmen, Restaurant Playa del Carmen, Best Pizza Playa del Carmen, Family Restaurant Playa del Carmen, Wings Playa del Carmen, Reservations Playa del Carmen, Online Order Playa del Carmen"],
  openGraph: {
    "title": "Boston's Pizza Playa del Carmen | Sports Bar & Restaurant",
    "description": "Experience Playa del Carmen's favorite sports bar & pizzeria. Handcrafted pizzas, live games, signature cocktails, and a family-friendly atmosphere. Book your table or order online!",
    "url": "https://www.bostonspizza.mx",
    "siteName": "Boston's Pizza Playa del Carmen",
    "images": [
      {
        "url": "http://img.b2bpic.net/free-photo/funny-brunette-girl-yellow-sweater-eating-pizza-restaurant_627829-7933.jpg",
        "alt": "Boston's Pizza Playa del Carmen - Dining Area"
      }
    ],
    "type": "website"
  },
  twitter: {
    "card": "summary_large_image",
    "title": "Boston's Pizza Playa del Carmen | Sports Bar & Restaurant",
    "description": "Experience Playa del Carmen's favorite sports bar & pizzeria. Handcrafted pizzas, live games, signature cocktails, and a family-friendly atmosphere. Book your table or order online!",
    "images": [
      "http://img.b2bpic.net/free-photo/funny-brunette-girl-yellow-sweater-eating-pizza-restaurant_627829-7933.jpg"
    ]
  },
  robots: {
    "index": true,
    "follow": true
  },
};

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["100", "300", "400", "500", "700", "900"],
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <ServiceWrapper>
        <body className={`${roboto.variable} antialiased`}>
          <Tag />
          {children}
          <script
              dangerouslySetInnerHTML={{
                  __html: `${getVisualEditScript()}`
              }}
          />
        </body>
      </ServiceWrapper>
    </html>
  );
}
