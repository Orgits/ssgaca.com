
import Layout from "@/components/layout/Layout"
import ServiceDetailsRightSidebar from "@/components/sections/ServiceDetailsRightSidebar"

export const metadata = {
    title: "Company Formation Services | SSGA CAs",
    description: "End-to-end company formation - Private Limited, Public Limited, Section 8, OPC. Name approval, MCA incorporation, MOA/AOA drafting, DSC/DIN, PAN/TAN/GST registration, post-incorporation compliance.",
    keywords: ["Company Formation", "Company Incorporation", "Private Limited Company", "OPC", "Section 8 Company", "MCA Registration"],
    authors: [{ name: "SSGA CAs" }],
    robots: "index, follow",
    openGraph: { type: "website", locale: "en_IN", url: "https://ssgacas.com/services/corporate-compliance/company-formation", siteName: "SSGA CAs", title: "Company Formation Services | SSGA CAs", description: "End-to-end company formation services with full regulatory compliance.", images: [{ url: "/assets/images/logo/ssgaca-logo.svg", width: 1200, height: 630, alt: "SSGA CAs" }] },
    twitter: { card: "summary_large_image", title: "Company Formation Services | SSGA CAs", description: "End-to-end company formation services with full regulatory compliance.", images: ["/assets/images/logo/ssgaca-logo.svg"] },
}

const siblingServices = [
    { name: "LLP Registration", href: "/services/corporate-compliance/llp-registration" },
    { name: "Corporate Governance", href: "/services/corporate-compliance/corporate-governance" },
    { name: "ROC Compliances", href: "/services/corporate-compliance/roc-compliances" },
    { name: "Business Restructuring", href: "/services/corporate-compliance/business-restructuring" },
]

const relatedCategories = [
    { name: "Taxation & Litigation", href: "/services/taxation", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "Audit & Assurance", href: "/services/audit-assurance", image: "/assets/images/sectionimg/servicev1img2.png" },
    { name: "International Taxation", href: "/services/international-taxation", image: "/assets/images/sectionimg/servicev1img3.png" },
    { name: "GST Compliance", href: "/services/gst-compliance", image: "/assets/images/sectionimg/servicev1img4.png" },
    { name: "Accounting & Finance", href: "/services/accounting-finance", image: "/assets/images/sectionimg/servicev1img1.png" },
    { name: "NRI Services", href: "/services/nri-services", image: "/assets/images/sectionimg/servicev1img2.png" },
]

const faqs = [
    { id: 1, question: "What types of companies can you help form?", answer: "We assist with Private Limited Company, Public Limited Company, One Person Company (OPC), and Section 8 Company (non-profit) formation." },
    { id: 2, question: "How long does company incorporation take?", answer: "Typically 7-15 business days for name approval and MCA incorporation, depending on document readiness and MCA processing times." },
    { id: 3, question: "What documents are required for company formation?", answer: "Identity and address proof of directors/shareholders, DSC, DIN, registered office proof, and other KYC documents. We provide a complete checklist based on your structure." },
    { id: 4, question: "Do you handle post-incorporation compliance?", answer: "Yes, we provide post-incorporation compliance including PAN/TAN/GST registration, first board meeting, statutory registers, and ongoing compliance support." },
    { id: 5, question: "Can foreign nationals be directors?", answer: "Yes, foreign nationals can be directors in Indian companies. They need to obtain DIN and DSC, and at least one director must be a Resident Director (182 days stay in India)." },
    { id: 6, question: "What is the minimum capital requirement?", answer: "There is no minimum paid-up capital requirement for Private Limited Companies under the current Companies Act. You can start with any capital amount." },
    { id: 7, question: "Do you help choose the right business structure?", answer: "Yes, we provide advisory on choosing the right structure (Private Limited, Public Limited, OPC, Section 8, LLP) based on your business goals, ownership, and compliance preferences." },
    { id: 8, question: "What are the ongoing compliance requirements?", answer: "Annual ROC filings (AOC-4, MGT-7), statutory register maintenance, board meetings, AGM, tax filings, and event-based compliances. We offer complete ongoing compliance management." },
]

export default function CompanyFormationPage() {
    return (
        <>
            <Layout headerStyle={2} footerStyle={2} breadcrumbTitle="Company Formation">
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
                        mainDescription="We offer end-to-end assistance in Company Formation to help entrepreneurs and businesses establish a strong legal foundation in India. We simplify the incorporation process, ensuring compliance with the Companies Act, 2013, and all related regulatory requirements."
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
                    />
                </div>
            </Layout>
        </>
    )
}