import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "Company Formation Services | SSGA CAs",
    description: "End-to-end assistance in Company Formation to help entrepreneurs establish a strong legal foundation in India. Private Limited, Public Limited, Section 8, OPC incorporation.",
    keywords: ["Company Formation", "Company Incorporation", "Private Limited", "OPC", "Section 8", "MCA Registration"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/company-formation", siteName: "SSGA CAs", title: "Company Formation Services | SSGA CAs", description: "End-to-end company formation services with full regulatory compliance.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Company Formation Services | SSGA CAs", description: "End-to-end company formation services with full regulatory compliance.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("company-formation")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What types of companies can you help form?", answer: "Private Limited, Public Limited, Section 8 (non-profit), and One Person Company (OPC)." },
    { id: 2, question: "What is the incorporation process?", answer: "Name approval, DSC/DIN obtaining, MOA/AOA drafting, MCA filing, and PAN/TAN/GST registration." },
    { id: 3, question: "How long does incorporation take?", answer: "Typically 7-15 business days, depending on document readiness and MCA processing." },
    { id: 4, question: "Do you provide post-incorporation support?", answer: "Yes, we provide post-incorporation compliance and advisory for smooth operations." },
]

export default function CompanyFormationPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="Company Formation">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">Company Formation</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Establish a strong legal foundation with end-to-end incorporation services.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="Company Formation"
                        mainTitle="Company Formation"
                        mainDescription="At SSGA CAs, we offer end-to-end assistance in Company Formation to help entrepreneurs and businesses establish a strong legal foundation in India. We simplify the incorporation process, ensuring compliance with the Companies Act, 2013, and all related regulatory requirements."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.png"
                        services={[
                            "Advisory on choosing the right business structure (Private Limited, Public Limited, Section 8, or One Person Company)",
                            "Name approval and incorporation with the Ministry of Corporate Affairs (MCA)",
                            "Drafting and filing of Memorandum of Association (MOA) and Articles of Association (AOA)",
                            "Obtaining Digital Signature Certificates (DSC) and Director Identification Numbers (DIN)",
                            "PAN, TAN, and GST registration support",
                            "Post-incorporation compliance and advisory for smooth operations",
                        ]}
                        whyChoose={[
                            "Experienced professionals with in-depth knowledge of Indian corporate laws",
                            "Hassle-free and time-bound incorporation process",
                            "One-stop support from company setup to ongoing compliance",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Start Your Business Journey with Confidence"
                        ctaSubtitle="With our Company Formation services, businesses can start their journey with confidence, backed by strong legal and regulatory support."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                    
                        currentSlug="company-formation"
                        currentCategoryHref="/services/corporate-compliance"/>
                </div>
            </Layout>
        </>
    )
}