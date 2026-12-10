import type { Metadata } from "next";
import { Playfair_Display, Plus_Jakarta_Sans, Noto_Serif_Bengali } from "next/font/google";
import "./globals.css";

const playfairDisplay = Playfair_Display({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-playfair",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
});

const notoSerifBengali = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-noto-serif-bengali",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.drsakib.com"),
  title: {
    default:
      "Dr. Sakib (ডা. আসির মোসাদ্দেক সাকিব) | Dentist & Dental Chamber in Patiya",
    template: "%s | Dr. Sakib Dental - Patiya",
  },
  description:
    "Dr. Asir Mosaddeque Sakib (ডা. সাকিব / ডাঃ সাকিব) - Dentist & Dental Chamber in Patiya, Chattogram. Visit Alam Medical Hall, Patiya (4:30 PM - 9:30 PM) for dental treatment, root canal, scaling, and online prescription access.",
  keywords: [
    "Dr Sakib",
    "dr sakib",
    "drsakib",
    "Dentist Sakib",
    "Dental Sakib",
    "Best Dental",
    "Dr Asir",
    "Asir Mosaddek",
    "Asir Mosaddeque",
    "Dr. Asir Mosaddeque Sakib",
    "Patiya",
    "patiya",
    "Dental Patiya",
    "Patiya Dental",
    "Dentist Patiya",
    "Dental Doctor Patiya",
    "Doctor Patiya",
    "Best Doctor Patiya",
    "Dental Chittagong",
    "Dentist Chittagong",
    "ডা. সাকিব",
    "ডাঃ সাকিব",
    "ডা সাকিব",
    "ডা. আসির মোসাদ্দেক সাকিব",
    "ডাঃ আসির মোসাদ্দেক সাকিব",
    "ডা আসির মোসাদ্দেক সাকিব",
    "পটিয়া",
    "পটিয়া ডেন্টাল",
    "পটিয়াতে দাঁতের ডাক্তার",
    "পটিয়া ডেন্টাল চেম্বার",
  ],
  icons: {
    icon: [
      { url: "/siteicon.png", type: "image/png" },
    ],
    shortcut: "/siteicon.png",
    apple: "/siteicon.png",
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Dr. Sakib (ডা. আসির মোসাদ্দেক সাকিব) | Dental Chamber in Patiya",
    description:
      "ডা. আসির মোসাদ্দেক সাকিব (বিডিএস, চট্টগ্রাম মেডিকেল কলেজ) - পটিয়াতে ডেন্টাল চেম্বার ও দাঁতের চিকিৎসা। চেম্বার সময়: বিকাল ৪:৩০ – রাত ৯:৩০।",
    url: "https://www.drsakib.com",
    siteName: "Dr. Sakib Dental Chamber",
    locale: "bn_BD",
    type: "website",
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "Dr. Sakib Dental",
  },
};

const dentistSchema = {
  "@context": "https://schema.org",
  "@type": "Dentist",
  name: "Dr. Asir Mosaddeque Sakib (Dr. Sakib)",
  alternateName: [
    "ডা. সাকিব",
    "ডাঃ সাকিব",
    "ডা সাকিব",
    "ডা. আসির মোসাদ্দেক সাকিব",
    "ডাঃ আসির মোসাদ্দেক সাকিব",
    "ডা আসির মোসাদ্দেক সাকিব",
    "Dr. Sakib Dental Chamber",
    "Patiya Dental",
    "পটিয়া",
    "Patiya",
  ],
  url: "https://www.drsakib.com",
  description:
    "Dr. Asir Mosaddeque Sakib BDS (Chittagong Medical College), BMDC Reg. 8263. Dental chamber in Patiya, Chattogram. Open 4:30 PM - 9:30 PM.",
  medicalSpecialty: "Dentistry",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "Alam Medical Hall, Adjacent to Patiya Govt. College, Anwara Alternative Road, Bus Station",
    addressLocality: "Patiya",
    addressRegion: "Chattogram",
    addressCountry: "BD",
  },
  areaServed: ["Patiya", "পটিয়া", "Chattogram", "Chittagong"],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Saturday",
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
      ],
      opens: "16:30",
      closes: "21:30",
    },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="bn"
      className={`${playfairDisplay.variable} ${plusJakartaSans.variable} ${notoSerifBengali.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans bg-[#F7F5F0] text-[#2C2A29] antialiased overflow-x-hidden">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(dentistSchema).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  );
}