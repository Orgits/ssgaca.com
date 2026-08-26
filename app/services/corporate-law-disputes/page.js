import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Corporate Law Disputes | SSGA CAs",
    description: "Expert advisory and representation in Corporate Law Disputes, helping businesses resolve conflicts related to governance, shareholders, directors, and compliance matters.",
    keywords: ["Corporate Law Disputes", "Shareholder Disputes", "Director Disputes", "NCLT", "NCLAT", "Corporate Governance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-law-disputes", siteName: "SSGA CAs", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in Corporate Law Disputes.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Corporate Law Disputes | SSGA CAs", description: "Expert advisory and representation in Corporate Law Disputes.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("corporate-law-disputes")
const relatedCategories = getRelatedCategories("/services/taxation")

const faqs = [
    { id: 1, question: "What types of corporate disputes do you handle?", answer: "We handle shareholder and director disputes, governance conflicts, compliance matters under the Companies Act, and representation before NCLT, NCLAT, and other tribunals." },
    { id: 2, question: "Do you assist with mediation and settlement?", answer: "Yes, we support mediation, negotiation, and settlement processes to resolve disputes efficiently while minimizing disruption to operations." },
    { id: 3, question: "What is the role of NCLT/NCLAT in corporate disputes?", answer: "NCLT and NCLAT are specialized tribunals for corporate matters. We represent clients before these forums for dispute resolution." },
    { id: 4, question: "Can you help with governance-related conflicts?", answer: "Yes, we provide advisory on compliance and regulatory matters under the Companies Act and help resolve conflicts arising from corporate governance issues." },
    { id: 5, question: "How do you approach dispute resolution?", answer: "We focus on practical solutions tailored to business objectives, with strong representation and proactive dispute management." },
]

export default function CorporateLawDisputesPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Corporate Law Disputes">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Corporate Law Disputes</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Expert advisory and representation in corporate disputes — governance, shareholders, directors, compliance.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Corporate Law Disputes"
                        mainTitle="Corporate Law Disputes"
                        mainDescription="At SSGA CAs, we provide expert advisory and representation in Corporate Law Disputes, helping businesses resolve conflicts related to governance, shareholders, directors, and compliance matters. Our team ensures that disputes are managed efficiently while minimizing disruption to operations."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Handling shareholder and director disputes",
                            "Resolution of conflicts arising from corporate governance issues",
                            "Advisory on compliance and regulatory matters under the Companies Act",
                            "Representation before NCLT, NCLAT, and other tribunals",
                            "Support in mediation, negotiation, and settlement processes",
                        ]}
                        whyChoose={[
                            "Experienced professionals well-versed in corporate laws and regulations",
                            "Practical solutions tailored to business objectives",
                            "Strong representation and proactive dispute management",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Resolve Corporate Disputes Effectively"
                        ctaSubtitle="By leveraging our expertise, companies can resolve disputes effectively, ensure compliance, and maintain smooth corporate operations."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Taxation & Litigation Services"
                    
                        currentSlug="corporate-law-disputes"
                        currentCategoryHref="/services/taxation"/>
                </div>
            </Layout>
        </>
    )
}