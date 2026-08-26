
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "LLP Registration Services | SSGA CAs",
    description: "Complete LLP registration - structure advisory, name approval, MCA incorporation, LLP Agreement drafting, DSC/DPIN, PAN/TAN/GST registration, annual filing compliance.",
    keywords: ["LLP Registration", "Limited Liability Partnership", "LLP Incorporation", "LLP Agreement", "DPIN", "LLP Compliance"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgaca.com/services/corporate-compliance/llp-registration", siteName: "SSGA CAs", title: "LLP Registration Services | SSGA CAs", description: "Complete LLP registration with the flexibility of partnership and limited liability.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "LLP Registration Services | SSGA CAs", description: "Complete LLP registration with the flexibility of partnership and limited liability.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "Company Formation", href: "/services/corporate-compliance/company-formation" },
    { name: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
    { name: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
    { name: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.webp" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.webp" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.webp" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.webp" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.webp" },
]

const faqs = [
    { id: 1, question: "What is an LLP?", answer: "A Limited Liability Partnership (LLP) is a hybrid business structure that combines the flexibility of a partnership with the benefit of limited liability for partners. It's governed by the LLP Act, 2008." },
    { id: 2, question: "Who should choose LLP over Private Limited Company?", answer: "LLPs are ideal for professionals (CAs, lawyers, consultants), small businesses, and startups seeking operational flexibility, lower compliance burden, and limited liability without complex corporate formalities." },
    { id: 3, question: "What is the minimum number of partners for an LLP?", answer: "An LLP requires a minimum of 2 designated partners, with at least one being a resident of India. There is no maximum limit on partners." },
    { id: 4, question: "What is an LLP Agreement?", answer: "The LLP Agreement is the charter document governing partners' rights, duties, profit sharing, management, and operational rules. It must be filed with ROC within 30 days of incorporation." },
    { id: 5, question: "What are the annual compliance requirements for LLP?", answer: "LLPs must file Form 11 (Annual Return) and Form 8 (Statement of Accounts & Solvency) annually, maintain statutory registers, and comply with tax filings (ITR, GST)." },
    { id: 6, question: "Can an LLP be converted to a Private Limited Company?", answer: "Yes, an LLP can be converted to a Private Limited Company under Section 366 of the Companies Act, 2013, subject to compliance with specified conditions and ROC approval." },
    { id: 7, question: "What are the tax implications for LLP?", answer: "LLPs are taxed as partnership firms - profits taxed at 30% + surcharge/cess at entity level, with no dividend distribution tax. Partners' share of profit is exempt in their hands." },
    { id: 8, question: "How long does LLP registration take?", answer: "Typically 7-15 business days for name approval and MCA incorporation, depending on document readiness and processing times." },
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
                                        <p className="font-ks font-16 lineh-26 weight-500 color-30 margin-t20">Flexible partnership structure with limited liability - ideal for professionals and startups.</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                    <ServiceDetailsRightSidebar
                        breadcrumbTitle="LLP Registration"
                        mainTitle="LLP Registration"
                        mainDescription="We provide complete assistance in LLP (Limited Liability Partnership) Registration, offering businesses the flexibility of a partnership with the benefit of limited liability. LLPs are ideal for professionals, startups, and small businesses looking for a cost-effective and compliance-friendly business structure."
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
                        currentCategoryHref="/services/corporate-compliance"
                    />
                </div>
            </Layout>
        </>
    )
}