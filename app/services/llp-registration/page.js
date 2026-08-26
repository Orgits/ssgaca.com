import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"
import { getSiblingServices, getRelatedCategories } from "@/lib/services"

export const metadata = {
    title: "LLP Registration Services | SSGA CAs",
    description: "Complete assistance in LLP (Limited Liability Partnership) Registration offering flexibility of partnership with limited liability. Ideal for professionals, startups, and small businesses.",
    keywords: ["LLP Registration", "Limited Liability Partnership", "LLP Incorporation", "LLP Agreement", "DPIN", "LLP Compliance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/llp-registration", siteName: "SSGA CAs", title: "LLP Registration Services | SSGA CAs", description: "Complete LLP registration with flexibility of partnership and limited liability.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "LLP Registration Services | SSGA CAs", description: "Complete LLP registration with flexibility of partnership and limited liability.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = getSiblingServices("llp-registration")
const relatedCategories = getRelatedCategories("/services/corporate-compliance")

const faqs = [
    { id: 1, question: "What is an LLP?", answer: "Limited Liability Partnership combines the flexibility of a partnership with the benefit of limited liability for partners." },
    { id: 2, question: "Who should choose LLP?", answer: "Professionals, startups, and small businesses looking for cost-effective and compliance-friendly business structure." },
    { id: 3, question: "What is the LLP Agreement?", answer: "The LLP Agreement governs partner rights, profit sharing, and operational rules. It must be filed with ROC within 30 days of incorporation." },
    { id: 4, question: "What are annual LLP compliances?", answer: "Form 11 (Annual Return) and Form 8 (Statement of Accounts & Solvency) must be filed annually." },
]

export default function LLPRegistrationPage() {
    return (
        <>
            <Layout headerStyle={1} footerStyle={2} breadcrumbTitle="LLP Registration">
                <div>
                    <div className="servicev1-section-area section-padding5">
                        <div className="container">
                            <div className="row">
                                <div className="col-lg-7 m-auto">
                                    <div className="servicev1-textarea margin-b60 text-center">
                                        <h1 className="font-48 font-lora weight-600 color-29 lineh-56">LLP Registration</h1>
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Flexible partnership structure with limited liability — ideal for professionals and startups.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="LLP Registration"
                        mainTitle="LLP Registration"
                        mainDescription="At SSGA CAs, we provide complete assistance in LLP (Limited Liability Partnership) Registration, offering businesses the flexibility of a partnership with the benefit of limited liability. LLPs are ideal for professionals, startups, and small businesses looking for a cost-effective and compliance-friendly business structure."
                        mainImage="/assets/images/sectionimg/servicedeailsimg1.webp"
                        services={[
                            "Advisory on LLP structure and partner arrangements",
                            "Name approval and incorporation with the Ministry of Corporate Affairs (MCA)",
                            "Drafting and filing of LLP Agreement",
                            "Obtaining Digital Signature Certificates (DSC) and Designated Partner Identification Numbers (DPIN)",
                            "PAN, TAN, and GST registration support",
                            "Advisory on annual filings and LLP compliance requirements",
                        ]}
                        whyChoose={[
                            "In-depth expertise in LLP laws and compliance",
                            "Seamless and hassle-free registration process",
                            "Customized solutions to meet partner and business needs",
                        ]}
                        siblingServices={siblingServices}
                        relatedCategories={relatedCategories}
                        faqs={faqs}
                        ctaTitle="Enjoy Partnership Flexibility with Limited Liability"
                        ctaSubtitle="With our LLP Registration services, businesses can enjoy operational flexibility, reduced compliance burden, and the security of limited liability."
                        ctaButtons={[
                            { text: "Schedule Consultation", href: "/contact", variant: "primary" },
                            { text: "Get a Quote", href: "/contact", variant: "secondary" },
                        ]}
                        categoryTitle="Corporate Compliance Services"
                    
                        currentSlug="llp-registration"
                        currentCategoryHref="/services/corporate-compliance"/>
                </div>
            </Layout>
        </>
    )
}