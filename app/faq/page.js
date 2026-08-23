import FAQContent from "./FAQContent";

export const metadata = {
    title: "Frequently Asked Questions | SSGA CAs - Audit, Tax & Advisory FAQs",
    description: "Find answers to common questions about SSGA CAs' services including audit, taxation, corporate compliance, international taxation, NRI services, and more.",
    keywords: ["FAQ", "Frequently Asked Questions", "Audit Services", "Tax Advisory", "Corporate Compliance", "International Taxation", "NRI Tax", "GST Compliance", "SSGA CAs"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: {
        type: "website",
        locale: "en_IN",
        url: "https://ssgacas.com/faq",
        siteName: "SSGA CAs",
        title: "Frequently Asked Questions | SSGA CAs",
        description: "Find answers to common questions about SSGA CAs' audit, tax, and advisory services.",
        images: [
            {
                url: "/assets/images/logo/ssgaca-logo.svg",
                width: 1200,
                height: 630,
                alt: "SSGA CAs FAQ",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "Frequently Asked Questions | SSGA CAs",
        description: "Find answers to common questions about SSGA CAs' audit, tax, and advisory services.",
        images: ["/assets/images/logo/ssgaca-logo.svg"],
    },
};

export default function FAQPage() {
    return <FAQContent />;
}