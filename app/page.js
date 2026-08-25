import Layout from "@/components/layout/Layout"
import Link from "next/link"

import About2 from "@/components/sections/About2"
import Blog2 from "@/components/sections/Blog2"
import Casestudy1 from "@/components/sections/Casestudy1"
import Client2 from "@/components/sections/Client2"
import Company1 from "@/components/sections/Company1"
import Contact2 from "@/components/sections/Contact2"
import Counter1 from "@/components/sections/Counter1"
import Cta3 from "@/components/sections/Cta3"
import Pricing1 from "@/components/sections/Pricing1"
import Service2 from "@/components/sections/Service2"
import Testimonial2 from "@/components/sections/Testimonial2"
import Welcome2 from "@/components/sections/Welcome2"

export const metadata = {
    title: "SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services",
    description: "SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory. Expert CAs, CS & CPAs delivering tailored solutions for businesses across India.",
    keywords: ["Chartered Accountants", "Audit Services", "Tax Advisory", "Corporate Compliance", "International Taxation", "NRI Tax Services", "GST Compliance", "Virtual CFO", "SSGA CAs"],
    authors: [{ name: "SSGA CAs" }],
    creator: "SSGA CAs",
    publisher: "SSGA CAs",
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com",
        siteName: "SSGA CAs",
        title: "SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services",
        description: "SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "SSGA CAs | Chartered Accountants | Audit, Tax & Advisory Services",
        description: "SSGA CAs - Leading Chartered Accountants firm providing comprehensive audit, taxation, corporate compliance, international taxation, NRI services, and business advisory.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
    verification: {
        google: "[SSGA TO PROVIDE GOOGLE VERIFICATION CODE]",
    },
}

export default function Home() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2}>
                <Welcome2 />
                <About2 />
                <Service2 />
                <Company1 />
                <Counter1 />
                <Client2 />
                <Casestudy1 />
                <Pricing1 />
                <Testimonial2 />
                <Blog2 />
                <Contact2 />
                <Cta3 />
            </Layout>
        </>
    )
}